import type { Lesson } from "../../lib/types";

export const brightestPositionOnStreet: Lesson = {
  question: 2021,
  statement:
    "A street has lamps sitting at integer positions. Each lamp `lights[i] = [position, range]` lights every point from `position - range` to `position + range`, inclusive. Return the brightest point - the point lit by the most lamps - choosing the smallest position when several points tie.",
  example: {
    input: "lights = [[-3, 2], [1, 2], [3, 3]]",
    output: "-1",
    explanation:
      "The spans are [-5, -1], [-1, 3] and [0, 6]. Every point from -1 to 3 is lit by two lamps, and -1 is the smallest of them.",
  },
  tags: ["Array", "Sorting", "Line Sweep"],
  approaches: [
    {
      id: "paint-every-point",
      name: "Paint every point",
      tagline: "Walk each lamp's span and bump a counter for every point it lights.",
      time: "O(n · R)",
      space: "O(n · R)",
      pseudocode: [
        "count = {}                     # point -> lamps covering it",
        "for i, r in lights:",
        "    for p from i - r to i + r:",
        "        count[p] += 1",
        "best, best_cnt = None, -1",
        "for p in sorted(count):",
        "    if count[p] > best_cnt:",
        "        best, best_cnt = p, count[p]",
        "return best",
      ],
      code: `def brightest_position(lights):
    count = {}
    for i, r in lights:
        for p in range(i - r, i + r + 1):
            count[p] = count.get(p, 0) + 1
    best, best_cnt = None, -1
    for p in sorted(count):
        if count[p] > best_cnt:
            best, best_cnt = p, count[p]
    return best`,
      steps: [
        {
          title: "Start with an empty street",
          body:
            "Brightness at a point is simply **how many lamp spans contain it**, so the most literal solution keeps a counter per point and paints every span.\n\nThe example has three lamps: at -3 (range 2), 1 (range 2) and 3 (range 3).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "lights = [position, range]",
              rows: [
                [-3, 2],
                [1, 2],
                [3, 3],
              ],
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "no points painted yet" },
          ],
        },
        {
          title: "Lamp 1: compute its span",
          body:
            "A lamp at `i` with range `r` lights every integer from `i - r` to `i + r`, both ends included.\n\nFor `i = -3, r = 2`: the left end is `-3 - 2 = -5` and the right end is `-3 + 2 = -1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "lights = [position, range]",
              rows: [
                [-3, 2],
                [1, 2],
                [3, 3],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "calc", label: "left end = i - r", left: "-3", op: "−", right: "2", result: "-5" },
            { kind: "calc", label: "right end = i + r", left: "-3", op: "+", right: "2", result: "-1" },
          ],
        },
        {
          title: "Paint -5 through -1",
          body:
            "The inner loop visits all five points and adds one lamp to each counter.\n\nEvery cell below is 1: the street is lit exactly once between -5 and -1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "lights = [position, range]",
              rows: [
                [-3, 2],
                [1, 2],
                [3, 3],
              ],
              states: { "0,0": "visited", "0,1": "visited" },
            },
            {
              kind: "array",
              label: "lamps covering each point",
              values: [1, 1, 1, 1, 1],
              indexLabels: [-5, -4, -3, -2, -1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "the small label under each cell is the street position",
            },
          ],
        },
        {
          title: "Lamp 2: compute its span",
          body:
            "`i = 1, r = 2` gives `1 - 2 = -1` on the left and `1 + 2 = 3` on the right.\n\nWatch -1: it is the right end of lamp 1 and the left end of lamp 2, so the spans overlap exactly there.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "lights = [position, range]",
              rows: [
                [-3, 2],
                [1, 2],
                [3, 3],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", label: "left end = i - r", left: "1", op: "−", right: "2", result: "-1" },
            { kind: "calc", label: "right end = i + r", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Paint -1 through 3",
          body:
            "-1 already had one lamp, so its counter becomes 2. The points 0, 1, 2, 3 are new and start at 1.\n\nThe counter is just a dictionary keyed by position - no sorting has happened yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "lights = [position, range]",
              rows: [
                [-3, 2],
                [1, 2],
                [3, 3],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
            {
              kind: "array",
              label: "lamps covering each point",
              values: [1, 1, 1, 1, 2, 1, 1, 1, 1],
              indexLabels: [-5, -4, -3, -2, -1, 0, 1, 2, 3],
              states: { 4: "compare" },
              caption: "-1 is now covered twice",
            },
          ],
        },
        {
          title: "Lamp 3: compute its span",
          body:
            "`i = 3, r = 3` gives `3 - 3 = 0` to `3 + 3 = 6`.\n\nThis span is wider, so it touches many painted points and a few brand-new ones.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "lights = [position, range]",
              rows: [
                [-3, 2],
                [1, 2],
                [3, 3],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "active",
                "2,1": "active",
              },
            },
            { kind: "calc", label: "left end = i - r", left: "3", op: "−", right: "3", result: "0" },
            { kind: "calc", label: "right end = i + r", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "Paint 0 through 6",
          body:
            "Points 0..3 were at 1 and rise to 2; points 4, 5, 6 are painted for the first time.\n\nFinal counters: `-5..-2 = 1`, `-1..3 = 2`, `4..6 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "lights = [position, range]",
              rows: [
                [-3, 2],
                [1, 2],
                [3, 3],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "visited",
                "2,1": "visited",
              },
            },
            {
              kind: "array",
              label: "lamps covering each point",
              values: [1, 1, 1, 1, 2, 2, 2, 2, 2, 1, 1, 1],
              indexLabels: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6],
            },
          ],
        },
        {
          title: "Scan for the brightest point",
          body:
            "Walk the positions in sorted order and keep a point only when its count is strictly greater than the best so far.\n\n`-5..-2` give 1, then `-1` gives 2 and wins. Points `0..3` also give 2, but `2 > 2` is false, so the tie stays with the smaller position.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Strictly greater is the tie-break",
            text: "Scanning left to right with `>` (not `>=`) keeps the first - that is, the smallest - position that reaches the maximum.",
          },
          visual: [
            {
              kind: "array",
              label: "lamps covering each point",
              values: [1, 1, 1, 1, 2, 2, 2, 2, 2, 1, 1, 1],
              indexLabels: [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6],
              states: { 4: "found", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
              pointers: [{ name: "brightest", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "-1" },
                { name: "best_cnt", value: "2" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "-1",
              sub: "2 lamps cover it, and it is the smallest such point",
            },
          ],
        },
      ],
    },
    {
      id: "check-starts",
      name: "Check only the starts",
      tagline: "The leftmost brightest point is always a span start, so test just those.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "starts = sorted(i - r for i, r in lights)",
        "best, best_cnt = None, -1",
        "for s in starts:",
        "    cover = 0",
        "    for i, r in lights:",
        "        if i - r <= s <= i + r:",
        "            cover += 1",
        "    if cover > best_cnt:",
        "        best, best_cnt = s, cover",
        "return best",
      ],
      code: `def brightest_position(lights):
    starts = sorted(i - r for i, r in lights)
    best, best_cnt = None, -1
    for s in starts:
        cover = 0
        for i, r in lights:
            if i - r <= s <= i + r:
                cover += 1
        if cover > best_cnt:
            best, best_cnt = s, cover
    return best`,
      steps: [
        {
          title: "Only starts can be brightest",
          body:
            "The lamp count only changes at span edges: it jumps up at `i - r` and drops at `i + r + 1`. Between edges it is constant.\n\nSo the leftmost point of any run with the maximum count is a span start. We only need to test starts.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "lights = [position, range]",
              rows: [
                [-3, 2],
                [1, 2],
                [3, 3],
              ],
            },
            {
              kind: "array",
              label: "starts = sorted i - r",
              values: [-5, -1, 0],
              caption: "one candidate per lamp, in ascending order",
            },
          ],
        },
        {
          title: "s = -5: count covering lamps",
          body:
            "For the candidate `s = -5`, ask every lamp whether `i - r <= s <= i + r`.\n\nOnly lamp 1, whose span is `[-5, -1]`, contains -5. The other two start too far right, so the count is 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [-5, -1, 0],
              states: { 0: "active" },
              pointers: [{ name: "s", index: 0 }],
            },
            {
              kind: "hash",
              label: "covering -5?",
              entries: [
                { key: "-3 ± 2 = [-5, -1]", value: "yes", state: "found" },
                { key: "1 ± 2 = [-1, 3]", value: "no", state: "muted" },
                { key: "3 ± 3 = [0, 6]", value: "no", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "cover", value: "1" }] },
          ],
        },
        {
          title: "1 beats -1 → best = -5",
          body:
            "`best_cnt` starts at -1, so the first candidate always wins: `1 > -1`.\n\nRemember both the point and its count.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [-5, -1, 0],
              states: { 0: "found" },
              pointers: [{ name: "best", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "-5" },
                { name: "best_cnt", value: "1" },
              ],
            },
          ],
        },
        {
          title: "s = -1: two lamps overlap",
          body:
            "Now `s = -1`: lamp 1 covers it at its right end, lamp 2 covers it at its left end, and lamp 3 is still too far right.\n\nThe count is 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [-5, -1, 0],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "s", index: 1 }],
            },
            {
              kind: "hash",
              label: "covering -1?",
              entries: [
                { key: "-3 ± 2 = [-5, -1]", value: "yes", state: "found" },
                { key: "1 ± 2 = [-1, 3]", value: "yes", state: "found" },
                { key: "3 ± 3 = [0, 6]", value: "no", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "cover", value: "2" }] },
          ],
        },
        {
          title: "2 beats 1 → best = -1",
          body:
            "Strictly greater again, so -1 replaces -5. From now on only a count of 3 or more could move the answer.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [-5, -1, 0],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "best", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "-1" },
                { name: "best_cnt", value: "2" },
              ],
            },
          ],
        },
        {
          title: "s = 0: count again",
          body:
            "`s = 0` is covered by lamp 2 and lamp 3, but lamp 1 has already ended at -1.\n\nThe count is 2 - the same as the best.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [-5, -1, 0],
              states: { 0: "out", 1: "found", 2: "active" },
              pointers: [{ name: "s", index: 2 }],
            },
            {
              kind: "hash",
              label: "covering 0?",
              entries: [
                { key: "-3 ± 2 = [-5, -1]", value: "no", state: "muted" },
                { key: "1 ± 2 = [-1, 3]", value: "yes", state: "found" },
                { key: "3 ± 3 = [0, 6]", value: "yes", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "cover", value: "2" }] },
          ],
        },
        {
          title: "2 > 2 is false → keep -1",
          body:
            "The new count ties the best, and the comparison is strict, so nothing is updated.\n\nTies always keep the earlier - that is, smaller - position.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [-5, -1, 0],
              states: { 0: "out", 1: "found", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "cover", value: "2" },
                { name: "best_cnt", value: "2" },
                { name: "2 > 2", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the best candidate",
          body:
            "Every start was tested once, and -1 was the first point to reach the maximum of 2.\n\nEach candidate rescans all lamps, so this is `O(n²)` - correct, but the sweep can do better.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "-1", sub: "O(n²) time · O(n) space" }],
        },
      ],
    },
    {
      id: "event-sweep",
      name: "Event sweep",
      tagline: "Record where the count changes, sort the edges, and sweep a running total.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "events = {}                   # point -> net change in count",
        "for i, r in lights:",
        "    events[i - r] += 1        # lamp starts",
        "    events[i + r + 1] -= 1    # lamp ended just before",
        "cnt, max_cnt, best = 0, 0, None",
        "for p in sorted(events):",
        "    cnt += events[p]",
        "    if cnt > max_cnt:",
        "        max_cnt, best = cnt, p",
        "return best",
      ],
      code: `def brightest_position(lights):
    events = {}
    for i, r in lights:
        events[i - r] = events.get(i - r, 0) + 1
        events[i + r + 1] = events.get(i + r + 1, 0) - 1
    cnt, max_cnt, best = 0, 0, None
    for p in sorted(events):
        cnt += events[p]
        if cnt > max_cnt:
            max_cnt, best = cnt, p
    return best`,
      steps: [
        {
          title: "Turn spans into edge events",
          body:
            "Instead of testing points one by one, record where the count changes: `+1` at a span's left end and `-1` just past its right end.\n\nIt must be `i + r + 1`, because `i + r` itself is still lit. A dictionary maps each point to its net change.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "lights = [position, range]",
              rows: [
                [-3, 2],
                [1, 2],
                [3, 3],
              ],
            },
            { kind: "hash", label: "events", entries: [], emptyHint: "no events yet" },
          ],
        },
        {
          title: "Lamp 1: events at -5 and 0",
          body:
            "Left edge: `-3 - 2 = -5`, so the count rises by 1 there. The span's last lit point is -1, so it stops counting at `-1 + 1 = 0`, where the count falls by 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "lights = [position, range]",
              rows: [
                [-3, 2],
                [1, 2],
                [3, 3],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "calc", label: "start: i - r", left: "-3", op: "−", right: "2", result: "-5" },
            { kind: "calc", label: "end + 1", left: "-1", op: "+", right: "1", result: "0" },
            {
              kind: "hash",
              label: "events",
              entries: [
                { key: "-5", value: "+1", state: "new" },
                { key: "0", value: "-1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Lamp 2: events at -1 and 4",
          body:
            "`1 - 2 = -1` gets `+1`, and since the span ends at 3, `3 + 1 = 4` gets `-1`.\n\nNo key collides yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "lights = [position, range]",
              rows: [
                [-3, 2],
                [1, 2],
                [3, 3],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", label: "start: i - r", left: "1", op: "−", right: "2", result: "-1" },
            { kind: "calc", label: "end + 1", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "hash",
              label: "events",
              entries: [
                { key: "-5", value: "+1", state: "muted" },
                { key: "-1", value: "+1", state: "new" },
                { key: "0", value: "-1", state: "muted" },
                { key: "4", value: "-1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Lamp 3: events at 0 and 7",
          body:
            "`3 - 3 = 0` gets `+1`, but 0 already holds `-1` from lamp 1's end - they cancel to **0**: one lamp stops exactly where another begins.\n\nThe span ends at 6, so `6 + 1 = 7` gets `-1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "lights = [position, range]",
              rows: [
                [-3, 2],
                [1, 2],
                [3, 3],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "active",
                "2,1": "active",
              },
            },
            { kind: "calc", label: "start: i - r", left: "3", op: "−", right: "3", result: "0" },
            { kind: "calc", label: "end + 1", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "hash",
              label: "events",
              entries: [
                { key: "-5", value: "+1", state: "muted" },
                { key: "-1", value: "+1", state: "muted" },
                { key: "0", value: "0", state: "active" },
                { key: "4", value: "-1", state: "muted" },
                { key: "7", value: "-1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort the event points",
          body:
            "The sweep must visit points in increasing order, so sort the keys: `-5, -1, 0, 4, 7`. Each delta travels with its point: `+1, +1, 0, -1, -1`.\n\nA running total over these deltas is exactly the lamp count at every point.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted events",
              values: ["+1", "+1", "0", "-1", "-1"],
              indexLabels: [-5, -1, 0, 4, 7],
              caption: "position under each delta",
            },
            {
              kind: "vars",
              items: [
                { name: "cnt", value: "0" },
                { name: "max_cnt", value: "0" },
                { name: "best", value: "None" },
              ],
            },
          ],
        },
        {
          title: "p = -5: cnt = 0 + 1 = 1",
          body:
            "Add the delta at -5 to the running count: `0 + 1 = 1`.\n\nThat is the number of lamps covering -5.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted events",
              values: ["+1", "+1", "0", "-1", "-1"],
              indexLabels: [-5, -1, 0, 4, 7],
              states: { 0: "active" },
              pointers: [{ name: "p", index: 0 }],
            },
            { kind: "calc", label: "cnt += events[-5]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "1 > 0 → best = -5",
          body:
            "The count beats the empty maximum, so record both the count and the point.\n\n`best = -5, max_cnt = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted events",
              values: ["+1", "+1", "0", "-1", "-1"],
              indexLabels: [-5, -1, 0, 4, 7],
              states: { 0: "found" },
              pointers: [{ name: "p", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cnt", value: "1" },
                { name: "max_cnt", value: "1" },
                { name: "best", value: "-5" },
              ],
            },
          ],
        },
        {
          title: "p = -1: cnt = 1 + 1 = 2",
          body:
            "Another span starts at -1, so the running count rises: `1 + 1 = 2`.\n\nTwo lamps now cover -1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted events",
              values: ["+1", "+1", "0", "-1", "-1"],
              indexLabels: [-5, -1, 0, 4, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "p", index: 1 }],
            },
            { kind: "calc", label: "cnt += events[-1]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "2 > 1 → best = -1",
          body: "A new maximum, so the answer moves right to -1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted events",
              values: ["+1", "+1", "0", "-1", "-1"],
              indexLabels: [-5, -1, 0, 4, 7],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "p", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cnt", value: "2" },
                { name: "max_cnt", value: "2" },
                { name: "best", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "p = 0: 2 + 0 = 2, no change",
          body:
            "At 0 the net delta is 0 - one lamp ends and another starts at the same point - so the count stays 2.\n\n`2 > 2` is false: the strict comparison keeps the smaller point, -1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted events",
              values: ["+1", "+1", "0", "-1", "-1"],
              indexLabels: [-5, -1, 0, 4, 7],
              states: { 0: "visited", 1: "found", 2: "compare" },
              pointers: [{ name: "p", index: 2 }],
            },
            { kind: "calc", label: "cnt += events[0]", left: "2", op: "+", right: "0", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "2 > 2", value: "false", state: "muted" },
                { name: "best", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Sweep ends → return -1",
          body:
            "At 4 the count drops to 1 and at 7 it is back to 0. Nothing ever exceeded 2, so the answer stays -1.\n\nEach edge is processed once after an `O(n log n)` sort - this is the optimal approach.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "sorted events",
              values: ["+1", "+1", "0", "-1", "-1"],
              indexLabels: [-5, -1, 0, 4, 7],
              states: { 0: "visited", 1: "found", 2: "visited", 3: "out", 4: "out" },
            },
            { kind: "answer", label: "return", value: "-1", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
