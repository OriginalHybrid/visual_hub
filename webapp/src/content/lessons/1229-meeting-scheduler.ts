import type { Lesson } from "../../lib/types";

export const meetingScheduler: Lesson = {
  question: 1229,
  statement:
    "Two people share their free time slots - `slots1[i] = [start, end]` for the first person, `slots2[i] = [start, end]` for the second (inclusive ranges, and each person's slots never overlap). Given a meeting `duration`, return the earliest window `[start, start + duration]` when both are free, or `[]` if none exists.",
  example: {
    input: "slots1 = [[10,50],[60,120],[140,210]], slots2 = [[0,15],[60,70]], duration = 8",
    output: "[60,68]",
    explanation:
      "The earliest shared window long enough for 8 minutes starts at 60: person 1 is free until 120 and person 2 from 60 to 70.",
  },
  tags: ["Array", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "every-pair",
      name: "Compare every pair",
      tagline: "Try each slot of one person against each slot of the other and keep the earliest overlap that fits.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "best = None",
        "for a in slots1:",
        "    for b in slots2:",
        "        left = max(a[0], b[0])",
        "        right = min(a[1], b[1])",
        "        if right - left >= duration:",
        "            if best is None or left < best:",
        "                best = left",
        "if best is None: return []",
        "return [best, best + duration]",
      ],
      code: `def min_available_duration(slots1, slots2, duration):
    best = None
    for a in slots1:
        for b in slots2:
            left = max(a[0], b[0])
            right = min(a[1], b[1])
            if right - left >= duration:
                if best is None or left < best:
                    best = left
    if best is None:
        return []
    return [best, best + duration]`,
      steps: [
        {
          title: "3 × 2 = 6 pairs to check",
          body:
            "Brute force asks the plain question: for every slot of person 1 and every slot of person 2, how long do they overlap? There are 3 × 2 = 6 pairs.\n\n`best` keeps the earliest start that fits the 8-minute meeting; the grid fills in as pairs are computed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "slots1",
              values: ["[10, 50]", "[60, 120]", "[140, 210]"],
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "array",
              label: "slots2",
              values: ["[0, 15]", "[60, 70]"],
              pointers: [{ name: "b", index: 0, tone: "mint" }],
            },
            {
              kind: "matrix",
              label: "overlap = right − left",
              rows: [
                ["?", "?"],
                ["?", "?"],
                ["?", "?"],
              ],
              caption: "row = index in slots1 · column = index in slots2",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "None" },
                { name: "duration", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Pair (0,0): [10,50] × [0,15]",
          body:
            "The shared window starts at the later start and ends at the earlier end:\n\n`left = max(10, 0) = 10` and `right = min(50, 15) = 15`.\n\nOnly then is the length `right − left` computed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "slots1",
              values: ["[10, 50]", "[60, 120]", "[140, 210]"],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "array",
              label: "slots2",
              values: ["[0, 15]", "[60, 70]"],
              states: { 0: "active" },
              pointers: [{ name: "b", index: 0, tone: "mint" }],
            },
            {
              kind: "matrix",
              label: "overlap = right − left",
              rows: [
                ["5", "?"],
                ["?", "?"],
                ["?", "?"],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "10" },
                { name: "right", value: "15" },
              ],
            },
            { kind: "calc", left: "15", op: "−", right: "10", result: "5" },
          ],
        },
        {
          title: "5 < 8 → not enough",
          body:
            "The overlap lasts 5 minutes, but the meeting needs 8. This pair is rejected - brute force does not return or discard anything, it simply moves on to the next pair.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "overlap = right − left",
              rows: [
                ["5", "?"],
                ["?", "?"],
                ["?", "?"],
              ],
              states: { "0,0": "muted" },
            },
            {
              kind: "calc",
              label: "overlap vs duration",
              left: "5",
              op: "<",
              right: "8",
              result: "True",
              verdict: "too-small",
              verdictText: "5 < 8 → skip this pair",
            },
            { kind: "vars", items: [{ name: "best", value: "None" }] },
          ],
        },
        {
          title: "Pairs (0,1) and (1,0): no overlap",
          body:
            "[10,50] vs [60,70]: `left = 60`, `right = 50` → `50 − 60 = −10`. Then [60,120] vs [0,15]: `left = 60`, `right = 15` → `15 − 60 = −45`.\n\nA negative length means the slots do not even touch, so both pairs are skipped.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "overlap = right − left",
              rows: [
                ["5", "−10"],
                ["−45", "?"],
                ["?", "?"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted" },
            },
            { kind: "calc", left: "50", op: "−", right: "60", result: "−10", verdict: "too-small", verdictText: "no overlap" },
            { kind: "calc", left: "15", op: "−", right: "60", result: "−45", verdict: "too-small", verdictText: "no overlap" },
          ],
        },
        {
          title: "Pair (1,1): [60,120] × [60,70]",
          body:
            "`left = max(60, 60) = 60` and `right = min(120, 70) = 70`.\n\nThe shared window is [60, 70], so its length is `70 − 60 = 10`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "slots1",
              values: ["[10, 50]", "[60, 120]", "[140, 210]"],
              states: { 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "array",
              label: "slots2",
              values: ["[0, 15]", "[60, 70]"],
              states: { 1: "active" },
              pointers: [{ name: "b", index: 1, tone: "mint" }],
            },
            {
              kind: "matrix",
              label: "overlap = right − left",
              rows: [
                ["5", "−10"],
                ["−45", "10"],
                ["?", "?"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "60" },
                { name: "right", value: "70" },
              ],
            },
            { kind: "calc", left: "70", op: "−", right: "60", result: "10" },
          ],
        },
        {
          title: "10 ≥ 8 → best = 60",
          body:
            "This overlap is long enough. Since `best` is still None, the start 60 is stored: `best = left`.\n\nA later pair replaces it only if its overlap starts earlier than 60.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "overlap = right − left",
              rows: [
                ["5", "−10"],
                ["−45", "10"],
                ["?", "?"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "found" },
            },
            {
              kind: "calc",
              label: "overlap vs duration",
              left: "10",
              op: "≥",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "fits the 8-minute meeting",
            },
            { kind: "vars", items: [{ name: "best", value: "60", state: "new" }] },
          ],
        },
        {
          title: "Return [60, 68]",
          body:
            "The last pairs are [140,210] vs [0,15] → `15 − 140 = −125` and [140,210] vs [60,70] → `70 − 140 = −70`. Neither fits, so `best` stays 60.\n\nReturn `[best, best + duration] = [60, 68]`.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Every pair is examined: with 10,000 slots each that is 100 million overlap checks. The next approaches avoid most of them.",
          },
          visual: [
            {
              kind: "matrix",
              label: "all overlaps",
              rows: [
                ["5", "−10"],
                ["−45", "10"],
                ["−125", "−70"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "found", "2,0": "muted", "2,1": "muted" },
            },
            { kind: "answer", label: "return", value: "[60, 68]", sub: "best 60 · duration 8" },
          ],
        },
      ],
    },
    {
      id: "heap-merge",
      name: "Merge with a heap",
      tagline: "Throw every long-enough slot into one heap; two overlapping slots from different people must surface side by side.",
      time: "O((m + n) log(m + n))",
      space: "O(m + n)",
      pseudocode: [
        "heap = [s for s in slots1 + slots2 if s[1] - s[0] >= duration]",
        "heapify(heap)",
        "while len(heap) > 1:",
        "    a = heappop(heap)",
        "    b = heap[0]",
        "    if a[1] - b[0] >= duration:",
        "        return [b[0], b[0] + duration]",
        "return []",
      ],
      code: `import heapq


def min_available_duration(slots1, slots2, duration):
    heap = [s for s in slots1 + slots2 if s[1] - s[0] >= duration]
    heapq.heapify(heap)
    while len(heap) > 1:
        a = heapq.heappop(heap)
        b = heap[0]
        if a[1] - b[0] >= duration:
            return [b[0], b[0] + duration]
    return []`,
      steps: [
        {
          title: "Keep only slots long enough",
          body:
            "A slot shorter than the meeting can never host it, so first filter every slot with `end − start >= 8`. Here all five slots qualify - their lengths are 40, 60, 70, 15 and 10.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "slots1",
              values: ["[10, 50]", "[60, 120]", "[140, 210]"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "slots2",
              values: ["[0, 15]", "[60, 70]"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "vars", items: [{ name: "kept", value: "5" }, { name: "duration", value: "8" }] },
          ],
        },
        {
          title: "Heapify by start",
          body:
            "All kept slots go into one min-heap ordered by start time. The smallest start is always on top, so popping repeatedly visits every slot in time order.\n\nThe array shows that pop order - and it mixes both people, which is the point.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "min-heap (pop order)",
              values: ["[0, 15]", "[10, 50]", "[60, 70]", "[60, 120]", "[140, 210]"],
              caption: "shown smallest start first",
            },
            { kind: "vars", items: [{ name: "len(heap)", value: "5" }] },
          ],
        },
        {
          title: "Pop [0,15], peek [10,50]: 15 − 10 = 5",
          body:
            "`a` is the earliest slot, popped off the heap. Now the top `b` is the next earliest start. Two slots can only share the time between b's start and a's end:\n\n`a[1] − b[0] = 15 − 10 = 5`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["[10, 50]", "[60, 70]", "[60, 120]", "[140, 210]"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "a (popped)", value: "[0, 15]" },
                { name: "b (top)", value: "[10, 50]", state: "active" },
              ],
            },
            { kind: "calc", left: "15", op: "−", right: "10", result: "5" },
          ],
        },
        {
          title: "5 < 8 → pop again: 50 − 60 = −10",
          body:
            "Five shared minutes are not enough, and every other slot starts even later than [10,50] - so `a` is useless and is dropped.\n\nNext: `a = [10, 50]`, `b = [60, 70]`, `a[1] − b[0] = 50 − 60 = −10`. The slots do not even overlap.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["[60, 70]", "[60, 120]", "[140, 210]"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "a (popped)", value: "[10, 50]" },
                { name: "b (top)", value: "[60, 70]", state: "active" },
              ],
            },
            { kind: "calc", left: "50", op: "−", right: "60", result: "−10", verdict: "too-small", verdictText: "no overlap" },
          ],
        },
        {
          title: "−10 < 8 → pop again: 70 − 60 = 10",
          body:
            "Discard once more. Now `a = [60, 70]` and `b = [60, 120]`:\n\n`a[1] − b[0] = 70 − 60 = 10` - finally a real overlap.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["[60, 120]", "[140, 210]"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "a (popped)", value: "[60, 70]" },
                { name: "b (top)", value: "[60, 120]", state: "active" },
              ],
            },
            { kind: "calc", left: "70", op: "−", right: "60", result: "10" },
          ],
        },
        {
          title: "10 ≥ 8 → return [60, 68]",
          body:
            "The two earliest-starting remaining slots overlap for 10 minutes, and `b = [60, 120]` is itself at least 8 long. So [60, 68] fits inside both people's time.\n\nBecause 60 is the smallest start left in the heap, no earlier answer exists.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why one heap is enough",
            text: "Slots of the same person never overlap, so a pair that passes the check must belong to different people.",
          },
          visual: [
            {
              kind: "calc",
              label: "overlap vs duration",
              left: "10",
              op: "≥",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "10 ≥ 8 → fits",
            },
            { kind: "answer", label: "return", value: "[60, 68]", sub: "b[0] = 60 · 60 + 8" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort both lists, then walk them together - always advance the slot that ends first.",
      time: "O(m log m + n log n)",
      space: "O(1) extra (ignoring the sort)",
      pseudocode: [
        "slots1.sort(by start); slots2.sort(by start)",
        "i = j = 0",
        "while i < len(slots1) and j < len(slots2):",
        "    left = max(slots1[i][0], slots2[j][0])",
        "    right = min(slots1[i][1], slots2[j][1])",
        "    if right - left >= duration:",
        "        return [left, left + duration]",
        "    if slots1[i][1] < slots2[j][1]:",
        "        i += 1",
        "    else:",
        "        j += 1",
        "return []",
      ],
      code: `def min_available_duration(slots1, slots2, duration):
    slots1.sort(key=lambda s: s[0])
    slots2.sort(key=lambda s: s[0])
    i = j = 0
    while i < len(slots1) and j < len(slots2):
        left = max(slots1[i][0], slots2[j][0])
        right = min(slots1[i][1], slots2[j][1])
        if right - left >= duration:
            return [left, left + duration]
        if slots1[i][1] < slots2[j][1]:
            i += 1
        else:
            j += 1
    return []`,
      steps: [
        {
          title: "Sort both lists by start",
          body:
            "After sorting, each list is a timeline in order. `i` and `j` walk them together, so every overlap is examined once and in time order.\n\nIn this example both lists are already sorted.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "slots1 (sorted)",
              values: ["[10, 50]", "[60, 120]", "[140, 210]"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "slots2 (sorted)",
              values: ["[0, 15]", "[60, 70]"],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Pair (0,0): overlap = 15 − 10 = 5",
          body:
            "The shared window is `[max(10, 0), min(50, 15)] = [10, 15]`.\n\nIts length is `right − left = 15 − 10 = 5`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "slots1",
              values: ["[10, 50]", "[60, 120]", "[140, 210]"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "slots2",
              values: ["[0, 15]", "[60, 70]"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "10" },
                { name: "right", value: "15" },
              ],
            },
            { kind: "calc", left: "15", op: "−", right: "10", result: "5" },
          ],
        },
        {
          title: "5 < 8 → advance the earlier end",
          body:
            "Five minutes is too short, so this pair fails. Any later slot starts even later, so the slot that ends first cannot overlap anything else useful: `50 < 15` is False, meaning [0,15] ends first - advance `j`.\n\nThat is the else branch of the end-time comparison.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "overlap vs duration",
              left: "5",
              op: "<",
              right: "8",
              result: "True",
              verdict: "too-small",
              verdictText: "not a match",
            },
            { kind: "calc", label: "slots1[i][1] < slots2[j][1]", left: "50", op: "<", right: "15", result: "False", verdictText: "else → j += 1" },
            {
              kind: "array",
              label: "slots2",
              values: ["[0, 15]", "[60, 70]"],
              states: { 0: "out" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "j", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Pair (0,1): overlap = 50 − 60 = −10",
          body:
            "`left = max(10, 60) = 60` and `right = min(50, 70) = 50`.\n\n`50 − 60 = −10`: the two slots do not overlap at all.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "slots1",
              values: ["[10, 50]", "[60, 120]", "[140, 210]"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "slots2",
              values: ["[0, 15]", "[60, 70]"],
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "60" },
                { name: "right", value: "50" },
              ],
            },
            { kind: "calc", left: "50", op: "−", right: "60", result: "−10" },
          ],
        },
        {
          title: "−10 < 8 → advance i",
          body:
            "Still no fit. Now `slots1[0]` ends at 50, before `slots2[1]` ends at 70 - so `50 < 70` is True and `i` moves on.\n\nDiscarding [10,50] is safe: every later slot of person 1 starts even later.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "slots1[i][1] < slots2[j][1]", left: "50", op: "<", right: "70", result: "True", verdict: "match", verdictText: "then → i += 1" },
            {
              kind: "array",
              label: "slots1",
              values: ["[10, 50]", "[60, 120]", "[140, 210]"],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "i", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Pair (1,1): overlap = 70 − 60 = 10",
          body:
            "`left = max(60, 60) = 60` and `right = min(120, 70) = 70`.\n\n`70 − 60 = 10` - enough for the 8-minute meeting.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "slots1",
              values: ["[10, 50]", "[60, 120]", "[140, 210]"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "slots2",
              values: ["[0, 15]", "[60, 70]"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "60" },
                { name: "right", value: "70" },
              ],
            },
            { kind: "calc", left: "70", op: "−", right: "60", result: "10" },
          ],
        },
        {
          title: "10 ≥ 8 → return [60, 68]",
          body:
            "The first overlap that fits is [60, 70], and both pointers reached it in increasing time order - so 60 is the earliest possible start.\n\nReturn `[left, left + duration] = [60, 68]`.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why discarding is safe",
            text: "If a slot ends first, any overlap it could have with a later slot of the other person is contained in the current pair - so no answer is lost.",
          },
          visual: [
            {
              kind: "calc",
              label: "overlap vs duration",
              left: "10",
              op: "≥",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "10 ≥ 8 → fits",
            },
            { kind: "answer", label: "return", value: "[60, 68]", sub: "O(m log m + n log n) · two pointers" },
          ],
        },
      ],
    },
  ],
};
