import type { Lesson } from "../../lib/types";

export const describeThePainting: Lesson = {
  question: 1943,
  statement:
    "A long, thin painting sits on a number line. Each segment `[start, end)` is painted with its own color, and wherever segments overlap their colors mix by adding together. Given `segments`, where `segments[i] = [start_i, end_i, color_i]`, return the finished painting as pieces `[start, end, mixedColor]`, merging neighbouring pieces that end up the same color.",
  example: {
    input: "segments = [[1,4,5],[4,7,7],[1,7,9]]",
    output: "[[1,4,14],[4,7,16]]",
    explanation:
      "[1,4) is covered by colors 5 and 9, so it becomes 14. [4,7) is covered by 7 and 9, so it becomes 16.",
  },
  tags: ["Array", "Hash Table", "Sorting", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Cut the line at every endpoint, then test every segment against every gap.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "points = sorted set of every start and end",
        "result = []",
        "for each gap [a, b) between neighbouring points:",
        "    color = 0",
        "    for s, e, c in segments:",
        "        if s <= a and b <= e: color += c",
        "    if color == 0: continue",
        "    if result and result[-1][2] == color: result[-1][1] = b",
        "    else: result.append([a, b, color])",
        "return result",
      ],
      code: `def split_painting(segments):
    points = sorted({x for s, e, _ in segments for x in (s, e)})
    result = []
    for a, b in zip(points, points[1:]):
        color = 0
        for s, e, c in segments:
            if s <= a and b <= e:
                color += c
        if color == 0:
            continue
        if result and result[-1][2] == color:
            result[-1][1] = b
        else:
            result.append([a, b, color])
    return result`,
      steps: [
        {
          title: "Endpoints split the line",
          body:
            "The mixed color can only change where some segment starts or ends. Collect every endpoint - here 1, 4 and 7 - and only the gaps between them can have a constant color.\n\nThat gives two gaps to check: [1,4) and [4,7). For each gap we will scan all three segments.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted endpoints",
              values: [1, 4, 7],
              caption: "the line is cut at 1, 4 and 7 - two gaps",
            },
            {
              kind: "vars",
              items: [
                { name: "segments", value: "3" },
                { name: "gaps", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Gap [1,4): first segment covers",
          body:
            "Start the gap [1,4) with `color = 0`. Check [1,4,5]: its start 1 ≤ 1 and its end 4 ≥ 4, so the whole gap lies inside it.\n\nAdd its color: `0 + 5 = 5`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "segments [start, end, color]",
              rows: [
                [1, 4, 5],
                [4, 7, 7],
                [1, 7, 9],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "checking row 0 against [1,4)",
            },
            { kind: "calc", label: "color", left: "0", op: "+", right: "5", result: "5" },
          ],
        },
        {
          title: "Second segment starts too late",
          body:
            "Next is [4,7,7]. Its start is 4, and `4 ≤ 1` is false - it begins after the gap does, so it cannot cover it.\n\nSkip it; `color` stays 5.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "segments [start, end, color]",
              rows: [
                [1, 4, 5],
                [4, 7, 7],
                [1, 7, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "compare", "1,1": "compare", "1,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "s", value: "4" },
                { name: "a", value: "1" },
                { name: "s ≤ a", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Third segment covers → 14",
          body:
            "Now [1,7,9]: `1 ≤ 1` and `4 ≤ 7` - it covers the gap. Add it to the running color: `5 + 9 = 14`.\n\nThe gap [1,4) is fully painted with mixed color 14.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "segments [start, end, color]",
              rows: [
                [1, 4, 5],
                [4, 7, 7],
                [1, 7, 9],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "calc", label: "color", left: "5", op: "+", right: "9", result: "14", verdict: "match", verdictText: "gap [1,4) is done" },
          ],
        },
        {
          title: "Store [1,4,14]",
          body:
            "`result` is empty, so the merge check fails and we append the first piece: `[1, 4, 14]`.\n\nIt goes onto the result stack and waits for its right neighbour.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "result", items: [{ value: "[1, 4, 14]", state: "active" }], topLabel: "last" },
          ],
        },
        {
          title: "Gap [4,7): first segment fails",
          body:
            "Move to [4,7) and reset `color = 0`. Check [1,4,5]: its start 1 ≤ 4, but its end 4 is before 7 - `b ≤ e` is false.\n\nSo the first segment is out of the picture for this gap.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "segments [start, end, color]",
              rows: [
                [1, 4, 5],
                [4, 7, 7],
                [1, 7, 9],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "b", value: "7" },
                { name: "e", value: "4" },
                { name: "b ≤ e", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Second segment covers → 7",
          body:
            "Check [4,7,7]: `4 ≤ 4` and `7 ≤ 7` - it covers the gap exactly. `0 + 7 = 7`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "segments [start, end, color]",
              rows: [
                [1, 4, 5],
                [4, 7, 7],
                [1, 7, 9],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "calc", label: "color", left: "0", op: "+", right: "7", result: "7" },
          ],
        },
        {
          title: "Third segment covers → 16",
          body:
            "And [1,7,9] spans this gap too: `7 + 9 = 16`.\n\nThe second piece is [4,7,16].",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "segments [start, end, color]",
              rows: [
                [1, 4, 5],
                [4, 7, 7],
                [1, 7, 9],
              ],
              states: { "1,0": "visited", "1,1": "visited", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "calc", label: "color", left: "7", op: "+", right: "9", result: "16", verdict: "match", verdictText: "gap [4,7) is done" },
          ],
        },
        {
          title: "14 ≠ 16 → append, don't merge",
          body:
            "Before appending, compare with the last stored color: 14 is not 16, so the two pieces stay separate.\n\nAppend [4,7,16]. If the colors had matched, we would merely extend the previous piece's end instead.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "result",
              items: [{ value: "[1, 4, 14]" }, { value: "[4, 7, 16]", state: "active" }],
              topLabel: "last",
            },
            {
              kind: "vars",
              items: [
                { name: "last color", value: "14" },
                { name: "new color", value: "16" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the painting",
          body:
            "No points remain, so the result is `[[1,4,14],[4,7,16]]`.\n\nIt is correct - but every gap rechecks every segment, so n segments cost O(n²) checks. The next approach removes that inner scan.",
          pseudoLine: 10,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Up to 2n gaps, each scanning n segments: about 2n² checks. For n = 100,000 that is 20 billion.",
          },
          visual: [
            {
              kind: "stack",
              label: "result",
              items: [{ value: "[1, 4, 14]", state: "found" }, { value: "[4, 7, 16]", state: "found" }],
            },
            { kind: "answer", label: "return", value: "[[1,4,14],[4,7,16]]", sub: "brute force · O(n²)" },
          ],
        },
      ],
    },
    {
      id: "event-sweep",
      name: "Event sweep",
      tagline: "Turn each segment into +color at its start and -color at its end; sweep the points once with a running total.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "events = {}                              # point -> color change",
        "for s, e, c in segments:",
        "    events[s] += c                       # paint starts",
        "    events[e] -= c                       # paint stops",
        "result, overlap, prev = [], 0, 0",
        "for point in sorted(events):",
        "    if overlap > 0:",
        "        if result and result[-1][2] == overlap: result[-1][1] = point",
        "        else: result.append([prev, point, overlap])",
        "    overlap += events[point]",
        "    prev = point",
        "return result",
      ],
      code: `def split_painting(segments):
    events = {}
    for s, e, c in segments:
        events[s] = events.get(s, 0) + c
        events[e] = events.get(e, 0) - c
    result = []
    overlap = prev = 0
    for point in sorted(events):
        if overlap > 0:
            if result and result[-1][2] == overlap:
                result[-1][1] = point
            else:
                result.append([prev, point, overlap])
        overlap += events[point]
        prev = point
    return result`,
      steps: [
        {
          title: "Every start adds its color",
          body:
            "Instead of asking which segments cover a gap, record how the color **changes** at each point: a segment contributes `+c` where it starts.\n\nAt point 1 both [1,4,5] and [1,7,9] start: `5 + 9 = 14`. At point 4 the [4,7,7] segment starts: `+7`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "segments [start, end, color]",
              rows: [
                [1, 4, 5],
                [4, 7, 7],
                [1, 7, 9],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
              caption: "the start column",
            },
            {
              kind: "hash",
              label: "events",
              entries: [
                { key: "1", value: "+14", state: "new" },
                { key: "4", value: "+7", state: "new" },
              ],
              emptyHint: "no events yet",
            },
            { kind: "calc", label: "at point 1", left: "5", op: "+", right: "9", result: "14" },
          ],
        },
        {
          title: "Every end subtracts its color",
          body:
            "A segment stops contributing at its end, so subtract there. Point 4 is both an end and a start: `-5` from the first segment, `+7` from the second, netting `7 - 5 = 2`.\n\nPoint 7 hosts two ends: `-7 - 9 = -16`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "segments [start, end, color]",
              rows: [
                [1, 4, 5],
                [4, 7, 7],
                [1, 7, 9],
              ],
              states: { "0,1": "active", "1,1": "active", "2,1": "active" },
              caption: "the end column",
            },
            {
              kind: "hash",
              label: "events",
              entries: [
                { key: "1", value: "+14" },
                { key: "4", value: "+2", state: "new" },
                { key: "7", value: "−16", state: "new" },
              ],
            },
            { kind: "calc", label: "at point 4", left: "7", op: "−", right: "5", result: "2" },
            { kind: "calc", label: "at point 7", left: "−7", op: "−", right: "9", result: "−16" },
          ],
        },
        {
          title: "Sweep the points in order",
          body:
            "Sort the touched points: 1, 4, 7. Walking them left to right with a running `overlap` reproduces the color of every gap - `overlap` after applying a point is the color between it and the next point.\n\n`prev` remembers where the current piece began.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted points",
              values: [1, 4, 7],
              pointers: [{ name: "next", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "overlap", value: "0" },
                { name: "prev", value: "0" },
              ],
            },
          ],
        },
        {
          title: "point = 1: nothing to close yet",
          body:
            "Before applying the event, `overlap` is 0 - nothing has been painted - so no piece is emitted.\n\nThen apply `+14`: `overlap = 0 + 14 = 14`, and `prev` becomes 1.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "events",
              entries: [
                { key: "1", value: "+14", state: "active" },
                { key: "4", value: "+2" },
                { key: "7", value: "−16" },
              ],
            },
            { kind: "calc", label: "overlap", left: "0", op: "+", right: "14", result: "14" },
            {
              kind: "vars",
              items: [
                { name: "overlap", value: "14", state: "new" },
                { name: "prev", value: "1" },
              ],
            },
          ],
        },
        {
          title: "point = 4: close [1,4) with 14",
          body:
            "Now `overlap = 14 > 0`, so the pending piece [prev, point) = [1,4) is complete with color 14. `result` is empty, so append it.\n\nThis is exactly the piece the brute force had to sum by hand.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "events",
              entries: [
                { key: "1", value: "+14", state: "muted" },
                { key: "4", value: "+2", state: "active" },
                { key: "7", value: "−16" },
              ],
            },
            { kind: "stack", label: "result", items: [{ value: "[1, 4, 14]", state: "active" }], topLabel: "last" },
          ],
        },
        {
          title: "Apply +2 → overlap 16",
          body:
            "The event at 4 changes the paint thickness: `14 + 2 = 16`. From 4 to the next point the painting is 16 thick.\n\n`prev` moves to 4.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "overlap", left: "14", op: "+", right: "2", result: "16" },
            {
              kind: "vars",
              items: [
                { name: "overlap", value: "16", state: "new" },
                { name: "prev", value: "4" },
              ],
            },
          ],
        },
        {
          title: "point = 7: close [4,7) with 16",
          body:
            "`overlap = 16 > 0`, so the piece [4,7) is finished with color 16. Compare with the last stored color: `14 ≠ 16`, so append instead of extending.\n\nThe painting is complete.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "events",
              entries: [
                { key: "4", value: "+2", state: "muted" },
                { key: "7", value: "−16", state: "active" },
              ],
            },
            {
              kind: "stack",
              label: "result",
              items: [{ value: "[1, 4, 14]" }, { value: "[4, 7, 16]", state: "active" }],
              topLabel: "last",
            },
            {
              kind: "vars",
              items: [
                { name: "last color", value: "14" },
                { name: "overlap", value: "16" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Apply −16 → 0",
          body:
            "The last event removes the remaining paint: `16 - 16 = 0`. Nothing is painted after 7, no more points are left, and `prev` moves to 7.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "overlap", left: "16", op: "−", right: "16", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "overlap", value: "0", state: "muted" },
                { name: "prev", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Return the two pieces",
          body:
            "`[[1,4,14],[4,7,16]]` - built by one sorted pass over the events.\n\nEach segment creates exactly two events, so sorting dominates: O(n log n) time and O(n) space.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "result",
              items: [{ value: "[1, 4, 14]", state: "found" }, { value: "[4, 7, 16]", state: "found" }],
            },
            { kind: "answer", label: "return", value: "[[1,4,14],[4,7,16]]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
