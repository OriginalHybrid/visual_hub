import type { Lesson } from "../../lib/types";

export const avoidFloodInTheCity: Lesson = {
  question: 1488,
  statement:
    "`rains[i] > 0` means lake `rains[i]` receives rain on day `i`; `rains[i] == 0` is a dry day when you may empty exactly one lake. A lake floods if it rains again while still full. Return the schedule - `-1` on rainy days, the emptied lake (or `1`) on dry days - or `[]` if a flood is unavoidable.",
  example: {
    input: "rains = [1, 2, 0, 0, 2, 1]",
    output: "[-1, -1, 2, 1, -1, -1]",
    explanation:
      "Day 2 is dry: lake 2 rains again on day 4 but lake 1 waits until day 5, so empty lake 2. Day 3: lake 1 is the only full lake - empty it. The rains on days 4 and 5 then land in empty lakes. With no dry days at all, as in [1, 2, 3, 4], the answer is simply [-1, -1, -1, -1].",
  },
  tags: ["Array", "Hash Table", "Greedy", "Binary Search", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "simulate-scan",
      name: "Simulate and scan ahead",
      tagline: "Keep the full lakes in a set and, on each dry day, scan forward to find which one rains next.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "full = set(); ans = []",
        "for i, lake in enumerate(rains):",
        "    if lake > 0:",
        "        if lake in full: return []    # it would flood",
        "        full.add(lake); ans.append(-1)",
        "    else:",
        "        pick = full lake whose next rain is earliest",
        "        if pick: full.remove(pick); ans.append(pick)",
        "        else: ans.append(1)",
        "return ans",
      ],
      code: `def avoid_flood(rains):
    full, ans = set(), []
    for i, lake in enumerate(rains):
        if lake:
            if lake in full:
                return []
            full.add(lake)
            ans.append(-1)
            continue
        pick, when = None, len(rains)
        for l in full:
            nxt = next((j for j in range(i + 1, len(rains)) if rains[j] == l), when)
            if nxt < when:
                pick, when = l, nxt
        if pick is None:
            ans.append(1)
        else:
            full.remove(pick)
            ans.append(pick)
    return ans`,
      steps: [
        {
          title: "Sweep the days, tracking full lakes",
          body:
            "Two pieces of state: `full`, the set of lakes currently holding water, and `ans`, the schedule we build left to right. A rainy day can only append `-1` - unless that lake is already full, in which case the flood is unavoidable and we return `[]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              pointers: [{ name: "i", index: 0 }],
              caption: "i walks the days",
            },
            { kind: "hash", label: "full", entries: [], emptyHint: "no lake is full yet" },
            {
              kind: "array",
              label: "ans",
              values: ["?", "?", "?", "?", "?", "?"],
              caption: "filled in as we go",
            },
          ],
        },
        {
          title: "Day 0: lake 1 rains",
          body:
            "`lake = 1` is not in `full`, so this rain is harmless: add the lake and write `-1` for the rainy day.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "full", entries: [{ key: "1", value: "full", state: "new" }] },
            {
              kind: "array",
              label: "ans",
              values: ["-1", "?", "?", "?", "?", "?"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Day 1: lake 2 rains",
          body:
            "Same story for lake 2 - it is not full, so `full = {1, 2}` and day 1 also writes `-1`.\n\nThe next day is dry, and now both lakes hold water.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "full",
              entries: [
                { key: "1", value: "full" },
                { key: "2", value: "full", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "ans",
              values: ["-1", "-1", "?", "?", "?", "?"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Day 2 is dry: who rains next?",
          body:
            "A dry day lets us empty one lake, and the safest choice is the lake that rains again soonest - it would flood first. So before deciding, scan ahead for every full lake: lake 2 next rains on day 4, lake 1 on day 5.\n\nCompare the two deadlines: `4 < 5`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "next rain",
              entries: [
                { key: "lake 2", value: "day 4", state: "found" },
                { key: "lake 1", value: "day 5" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "lake 2 is the most urgent",
            },
          ],
        },
        {
          title: "Empty lake 2 on day 2",
          body:
            "`pick = 2`, so lake 2 leaves `full` and day 2 records `2`. Lake 1 stays full - its deadline is later.\n\nA dry day is a limited resource, and the greedy rule spends it on the earliest deadline.",
          pseudoLine: 8,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why the earliest rain?",
            text: "If the earliest deadline were missed, no other choice could have saved it. Exchanging any other pick for the earliest never makes the schedule worse.",
          },
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              states: { 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "hash", label: "full", entries: [{ key: "1", value: "full" }] },
            {
              kind: "array",
              label: "ans",
              values: ["-1", "-1", "2", "?", "?", "?"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Day 3 is dry: only lake 1 is full",
          body:
            "This time the scan finds a single candidate: lake 1, whose next rain is day 5. With nothing to compare against, it is trivially the earliest deadline.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "hash", label: "full", entries: [{ key: "1", value: "full" }] },
            {
              kind: "hash",
              label: "next rain",
              entries: [{ key: "lake 1", value: "day 5", state: "found" }],
            },
            { kind: "vars", items: [{ name: "pick", value: "1" }] },
          ],
        },
        {
          title: "Empty lake 1 on day 3",
          body:
            "`full` is now empty and day 3 records `1`. Both dangerous rains have been defused before they happen.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "full", entries: [], emptyHint: "every lake is empty" },
            {
              kind: "array",
              label: "ans",
              values: ["-1", "-1", "2", "1", "?", "?"],
              states: { 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Days 4-5: the rains land safely",
          body:
            "Lake 2 rains on day 4 and lake 1 on day 5. Each was emptied in time, so the membership check `lake in full` is false both times: `full` simply grows again and both days write `-1`.\n\nNo flood ever occurred, so the whole schedule survives.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              states: { 4: "active", 5: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "full",
              entries: [
                { key: "2", value: "full" },
                { key: "1", value: "full" },
              ],
            },
            {
              kind: "array",
              label: "ans",
              values: ["-1", "-1", "2", "1", "-1", "-1"],
              states: { 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Return the schedule",
          body:
            "Every day is decided: `[-1, -1, 2, 1, -1, -1]`.\n\nThe greedy choice was right, but finding each next rain by scanning every remaining day makes this O(n³) - the next approaches fix exactly that.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "ans",
              values: [-1, -1, 2, 1, -1, -1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[-1, -1, 2, 1, -1, -1]", sub: "no flood" },
          ],
        },
      ],
    },
    {
      id: "next-rain-heap",
      name: "Next rain + min-heap",
      tagline: "Precompute each lake's next rain; a min-heap of those days tells every dry day exactly which lake to empty.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "nxt = positions of every lake (decreasing)",
        "ans, heap = [], []",
        "for i, lake in enumerate(rains):",
        "    if lake > 0:",
        "        if lake rains again later: push its next rain day",
        "        ans.append(-1)",
        "    elif heap:",
        "        j = pop the soonest next rain",
        "        if j < i: return []      # that lake already flooded",
        "        ans.append(rains[j])     # empty that lake",
        "    else: ans.append(1)",
        "return ans if heap is empty else []",
      ],
      code: `import heapq
def avoid_flood(rains):
    nxt = {}
    for i in range(len(rains) - 1, -1, -1):
        nxt.setdefault(rains[i], []).append(i)
    ans, heap = [], []
    for i, lake in enumerate(rains):
        if lake:
            if len(nxt[lake]) > 1:
                nxt[lake].pop()
                heapq.heappush(heap, nxt[lake][-1])
            ans.append(-1)
        elif heap:
            j = heapq.heappop(heap)
            if j < i:
                return []
            ans.append(rains[j])
        else:
            ans.append(1)
    return ans if not heap else []`,
      steps: [
        {
          title: "Build every lake's rain days",
          body:
            "Walk the array right to left and append each day to its lake's list. Because we move backwards, each list comes out in decreasing order - so its **last** element is always that lake's next rain.\n\nLake 1 gets days 5, 0; lake 2 gets days 4, 1.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              pointers: [{ name: "i", index: 5 }],
              caption: "built from right to left",
            },
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "1", value: "[5, 0] · next = 0", state: "active" },
                { key: "2", value: "[4, 1] · next = 1" },
              ],
            },
          ],
        },
        {
          title: "Day 0: push lake 1's next rain",
          body:
            "`nxt[1]` holds two days, so this is not lake 1's last rain: pop today (0) and push the new last element, day 5, into a min-heap.\n\nThe heap is a to-do list - when one of its days arrives, that lake must already be empty.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "1", value: "[5]", state: "new" },
                { key: "2", value: "[4, 1]" },
              ],
            },
            {
              kind: "hash",
              label: "heap",
              entries: [{ key: "5", value: "lake 1 rains", state: "new" }],
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "rains again → push day 5",
            },
          ],
        },
        {
          title: "Day 1: lake 2 joins the heap",
          body:
            "Same check for lake 2: `2 > 1`, so pop day 1 and push day 4. The heap now holds two deadlines, smallest on top: `[4, 5]`.\n\nBoth days 0 and 1 wrote `-1` to the answer.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "heap",
              entries: [
                { key: "4", value: "lake 2 rains", state: "new" },
                { key: "5", value: "lake 1 rains" },
              ],
            },
            {
              kind: "array",
              label: "ans",
              values: ["-1", "-1", "?", "?", "?", "?"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Day 2 dry: pop the soonest deadline",
          body:
            "The heap hands back day 4 - lake 2's next rain. Before emptying anything, check the deadline against today: `4 < 2` is **false**, so day 4 is still ahead and lake 2 is safe to empty.\n\nDay 2 records lake 2.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "heap after pop",
              entries: [{ key: "5", value: "lake 1 rains" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "day 4 is not before day 2 → safe",
            },
            {
              kind: "array",
              label: "ans",
              values: ["-1", "-1", "2", "?", "?", "?"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Day 3 dry: pop day 5",
          body:
            "Again the smallest deadline: day 5 for lake 1. `5 < 3` is false as well, so empty lake 1 and record it.\n\nThe heap is now empty - no lake is waiting for a dry day anymore.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "heap after pop", entries: [], emptyHint: "no pending deadlines" },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "day 5 is not before day 3 → safe",
            },
            {
              kind: "array",
              label: "ans",
              values: ["-1", "-1", "2", "1", "?", "?"],
              states: { 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Days 4-5: nothing left to push",
          body:
            "Both lakes rain again, but each has only one occurrence left in its list (`nxt` is `[4]` and `[5]`), so the `len > 1` check fails and no new deadline is pushed. The rainy days just write `-1`.\n\nThe heap only ever holds lakes that will rain again.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              states: { 4: "active", 5: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "1", value: "[5]" },
                { key: "2", value: "[4]" },
              ],
            },
            { kind: "hash", label: "heap", entries: [], emptyHint: "nothing pending" },
            { kind: "array", label: "ans", values: [-1, -1, 2, 1, -1, -1] },
          ],
        },
        {
          title: "Heap empty → return schedule",
          body:
            "After the sweep the heap must be empty: a lake still in it would rain again with no dry day left to save it - that is why `[1, 2, 0, 1, 2]` returns `[]`.\n\nHere it is empty, so we return the schedule.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              left: "len(heap)",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "no lake left waiting",
            },
            { kind: "answer", label: "return", value: "[-1, -1, 2, 1, -1, -1]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "last-rain-bisect",
      name: "Last rain + sorted dry days",
      tagline: "Sweep once: when a lake rains again, spend the earliest unused dry day after its last rain - binary search finds it.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "dry = sorted indices where rains[i] == 0",
        "last, ans = {}, [-1] * len(rains)",
        "for i, lake in enumerate(rains):",
        "    if lake == 0: continue",
        "    if lake in last:",
        "        k = bisect_right(dry, last[lake])",
        "        if k == len(dry) or dry[k] > i: return []",
        "        ans[dry.pop(k)] = lake",
        "    last[lake] = i",
        "for i in dry: ans[i] = 1",
        "return ans",
      ],
      code: `from bisect import bisect_right
def avoid_flood(rains):
    dry = [i for i, x in enumerate(rains) if x == 0]
    last, ans = {}, [-1] * len(rains)
    for i, lake in enumerate(rains):
        if lake == 0:
            continue
        if lake in last:
            k = bisect_right(dry, last[lake])
            if k == len(dry) or dry[k] > i:
                return []
            ans[dry.pop(k)] = lake
        last[lake] = i
    for i in dry:
        ans[i] = 1
    return ans`,
      steps: [
        {
          title: "Collect the dry days",
          body:
            "Instead of hunting for the next rain, collect every dry day up front: `dry = [2, 3]` - already sorted, because we scan left to right.\n\n`last[lake]` remembers when each lake last rained, and `ans` starts as all `-1`, which is already correct for rainy days.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              states: { 2: "compare", 3: "compare" },
              caption: "dry days are the zeros",
            },
            {
              kind: "array",
              label: "dry (day indices)",
              values: [2, 3],
              caption: "sorted for free",
            },
            { kind: "hash", label: "last", entries: [], emptyHint: "no lake has rained yet" },
          ],
        },
        {
          title: "Days 0-1: stamp last",
          body:
            "A lake that rains for the first time cannot flood - there was no earlier rain to trap. So we only record `last[1] = 0` and `last[2] = 1`.\n\nNothing is written to `ans`; rainy days are already `-1`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "rains",
              values: [1, 2, 0, 0, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "1", value: "day 0" },
                { key: "2", value: "day 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 4: lake 2 rains again",
          body:
            "Lake 2 last rained on day 1 and is full. We need an unused dry day **after day 1**: `bisect_right([2, 3], 1)` returns index 0, i.e. day 2.\n\nCheck it lands before today: `2 < 4`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dry (day indices)",
              values: [2, 3],
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "day 2 is usable",
            },
            { kind: "hash", label: "last", entries: [{ key: "1", value: "day 0" }, { key: "2", value: "day 1" }] },
          ],
        },
        {
          title: "Empty lake 2 on day 2",
          body:
            "Assign `ans[2] = 2` and remove day 2 from `dry` - it is spent. `dry` shrinks to `[3]`.\n\nUsing the earliest usable day is deliberate: later dry days stay available for later emergencies.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ans",
              values: [-1, -1, 2, -1, -1, -1],
              states: { 2: "found" },
            },
            { kind: "array", label: "dry (day indices)", values: [3] },
          ],
        },
        {
          title: "Day 5: bisect for lake 1",
          body:
            "Lake 1 last rained on day 0. `bisect_right([3], 0)` finds day 3, the only dry day left, and `3 < 5` holds.\n\nIf no such day existed - say `dry` were empty, as on day 4 of `[1, 2, 0, 1, 2]` - the lake would flood and we would return `[]`.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The flood check",
            text: "k == len(dry) means there is no dry day left; dry[k] > i means the next one is too late. Either way: return [].",
          },
          visual: [
            {
              kind: "array",
              label: "dry (day indices)",
              values: [3],
              pointers: [{ name: "k", index: 0 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "day 3 is usable",
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "1", value: "day 0" },
                { key: "2", value: "day 4" },
              ],
            },
          ],
        },
        {
          title: "Empty lake 1 on day 3",
          body:
            "`ans[3] = 1`, and `dry` is now empty - every dry day has been assigned to a lake that needed it.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ans",
              values: [-1, -1, 2, 1, -1, -1],
              states: { 2: "found", 3: "found" },
            },
            { kind: "array", label: "dry (day indices)", values: [], caption: "nothing left" },
          ],
        },
        {
          title: "Leftover dry days get 1",
          body:
            "Any dry day that was never needed simply records `1` - we emptied nothing. Here there are none.\n\nFinally return `ans`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "ans",
              values: [-1, -1, 2, 1, -1, -1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[-1, -1, 2, 1, -1, -1]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
