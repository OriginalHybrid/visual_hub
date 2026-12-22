import type { Lesson } from "../../lib/types";

export const kEmptySlots: Lesson = {
  question: 683,
  statement:
    "You have `n` bulbs in a row, numbered `1..n`. On day `i + 1` the bulb at position `bulbs[i]` lights up. Given `k`, return the earliest day on which two lit bulbs have exactly `k` empty slots between them, or `-1` if that never happens.",
  example: {
    input: "bulbs = [1, 3, 2], k = 1",
    output: "2",
    explanation: "On day 2 the bulbs at positions 1 and 3 are lit, and position 2 is still empty between them.",
  },
  tags: ["Array", "Sliding Window", "Ordered Set"],
  approaches: [
    {
      id: "simulate-every-day",
      name: "Simulate every day",
      tagline: "Light the next bulb, rescan the row, and stop at the first pair with exactly k empty slots.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "lit = [False] * n",
        "for day, pos in enumerate(bulbs, 1):",
        "    lit[pos - 1] = True",
        "    last = -1                    # last lit slot seen in this scan",
        "    for p in range(n):",
        "        if lit[p]:",
        "            if last != -1 and p - last - 1 == k:",
        "                return day",
        "            last = p",
        "return -1",
      ],
      code: `def k_empty_slots(bulbs, k):
    n = len(bulbs)
    lit = [False] * n
    for day, pos in enumerate(bulbs, 1):
        lit[pos - 1] = True
        last = -1
        for p in range(n):
            if lit[p]:
                if last != -1 and p - last - 1 == k:
                    return day
                last = p
    return -1`,
      steps: [
        {
          title: "Three slots, all dark",
          body:
            "Track the row as a boolean array: `lit[p]` is true once the bulb at position p has shone. Nothing is lit yet, so every entry starts as `False`.\n\nEach day follows the same rhythm: light one bulb, then rescan left to right, remembering the previous lit slot in `last` so the gap to the next lit slot can be measured.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 3, 2],
              indexLabels: ["d1", "d2", "d3"],
              caption: "position that lights up on each day",
            },
            {
              kind: "array",
              label: "lit slots",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted" },
              caption: "positions 1..n - nothing lit yet",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Day 1: light position 1",
          body:
            "`bulbs[0] = 1`, so on day 1 the bulb at position 1 switches on: `lit[0] = True`.\n\nOnly after lighting it does the scan run - a bulb turned on today can complete a pair today.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 3, 2],
              indexLabels: ["d1", "d2", "d3"],
              pointers: [{ name: "day", index: 0 }],
            },
            {
              kind: "array",
              label: "lit slots",
              values: [1, 2, 3],
              states: { 0: "active", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "1" },
                { name: "pos", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Day 1 scan: only one lit",
          body:
            "The scan reaches slot 1 first. `last` is still -1, so there is no earlier bulb to measure against - the slot simply becomes `last = 1`.\n\nSlots 2 and 3 are dark, so the day ends without a pair.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "lit slots",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "muted", 2: "muted" },
              pointers: [{ name: "last", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "last", value: "1" },
                { name: "pair", value: "none", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Day 2: light position 3",
          body:
            "`bulbs[1] = 3` - the second bulb lights at position 3. Two bulbs now shine, 1 and 3, so the next scan has a real chance to find a pair.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 3, 2],
              indexLabels: ["d1", "d2", "d3"],
              pointers: [{ name: "day", index: 1 }],
            },
            {
              kind: "array",
              label: "lit slots",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "muted", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "2" },
                { name: "pos", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Measure the gap: 3 − 1 − 1",
          body:
            "The scan passes slot 1 (`last = 1`), skips the dark slot 2, then reaches lit slot 3. The number of empty slots between two lit bulbs is `p - last - 1`: first the distance `3 - 1 = 2`, then `2 - 1 = 1` empty slot.\n\nOnly now is that 1 compared with `k = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "lit slots",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "muted", 2: "compare" },
              pointers: [
                { name: "last", index: 0 },
                { name: "p", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "distance", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "calc",
              label: "empty slots",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 == k",
            },
          ],
        },
        {
          title: "1 == k → return day 2",
          body:
            "The condition is true, so the function returns the current day, 2.\n\nIf no day had matched, the loop would finish and `return -1` would answer instead.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "lit slots",
              values: [1, 2, 3],
              states: { 0: "found", 1: "muted", 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "positions 1 and 3 lit, slot 2 empty" },
          ],
        },
      ],
    },
    {
      id: "sorted-lit-positions",
      name: "Sorted lit positions",
      tagline: "Keep the lit positions sorted - a new bulb only splits one gap, so only its neighbours matter.",
      time: "O(n²) with list insert (O(n log n) with a balanced tree)",
      space: "O(n)",
      pseudocode: [
        "lit = []                     # sorted positions of lit bulbs",
        "for day, pos in enumerate(bulbs, 1):",
        "    i = bisect_left(lit, pos)  # where pos belongs",
        "    if i > 0 and pos - lit[i - 1] - 1 == k:",
        "        return day            # k empty slots to the left neighbour",
        "    if i < len(lit) and lit[i] - pos - 1 == k:",
        "        return day            # k empty slots to the right neighbour",
        "    lit.insert(i, pos)",
        "return -1",
      ],
      code: `from bisect import bisect_left
def k_empty_slots(bulbs, k):
    lit = []
    for day, pos in enumerate(bulbs, 1):
        i = bisect_left(lit, pos)
        if i > 0 and pos - lit[i - 1] - 1 == k:
            return day
        if i < len(lit) and lit[i] - pos - 1 == k:
            return day
        lit.insert(i, pos)
    return -1`,
      steps: [
        {
          title: "Keep the lit positions sorted",
          body:
            "Instead of rescanning the whole row every day, keep one sorted list `lit` of the shining positions. Inserting a new bulb splits exactly one gap, so only its two neighbours can form a new window of k empty slots.\n\n`bisect_left` returns the index `i` where the new position belongs - that index tells us who the neighbours are.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 3, 2],
              indexLabels: ["d1", "d2", "d3"],
            },
            { kind: "vars", items: [{ name: "lit (sorted)", value: "[]" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "Day 1: where does 1 belong?",
          body:
            "`bisect_left([], 1)` is 0 - the list is empty, so position 1 would sit at index 0.\n\nWith `i = 0` there is no left neighbour (`i > 0` is false) and no right neighbour (`i < len(lit)` is false).",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 3, 2],
              indexLabels: ["d1", "d2", "d3"],
              pointers: [{ name: "day", index: 0 }],
            },
            { kind: "vars", items: [{ name: "pos", value: "1" }, { name: "i", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Day 1: insert 1",
          body:
            "No neighbours to check, so the bulb is simply inserted: `lit = [1]`. Position 1 is now the only lit position.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "lit (sorted)",
              values: [1],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "lit", value: "[1]", state: "found" }] },
          ],
        },
        {
          title: "Day 2: where does 3 belong?",
          body:
            "The sorted list is `[1]` and `1 < 3`, so `bisect_left([1], 3) = 1`: one element sits to the left, none to the right.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 3, 2],
              indexLabels: ["d1", "d2", "d3"],
              pointers: [{ name: "day", index: 1 }],
            },
            {
              kind: "array",
              label: "lit (sorted)",
              values: [1],
              pointers: [{ name: "i-1", index: 0 }],
            },
            { kind: "vars", items: [{ name: "pos", value: "3" }, { name: "i", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Left gap: 3 − 1 − 1",
          body:
            "Left neighbour check: `lit[i-1] = lit[0] = 1`. The number of empty slots is `pos - lit[i-1] - 1`: first the distance `3 - 1 = 2`, then `2 - 1 = 1` empty slot.\n\nCompare that with `k = 1` - it matches.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "lit (sorted)",
              values: [1],
              states: { 0: "compare" },
              pointers: [{ name: "i-1", index: 0 }],
            },
            { kind: "calc", label: "distance", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "calc",
              label: "empty slots",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 == k",
            },
          ],
        },
        {
          title: "Right neighbour: none",
          body:
            "The second guard asks `i < len(lit)`: `1 < 1` is false, so there is no right neighbour and this branch is skipped.\n\nThat is all the checking a new bulb needs - the rest of the sorted list cannot have changed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "lit (sorted)",
              values: [1],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "len(lit)", value: "1" },
                { name: "i < len(lit)", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return day 2",
          body:
            "The left gap matched, so return the current day, 2.\n\nNotice we never looked at slot 2 directly: both ends are lit and `3 - 1 - 1 = 1`, so the single slot between them must be empty.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "lit (sorted)",
              values: [1],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "gap between positions 1 and 3 is exactly k" },
          ],
        },
      ],
    },
    {
      id: "days-array-window",
      name: "Days array + window scan",
      tagline: "Invert bulbs into light-up days, then slide a window and kill it only when a middle slot lights too early.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "days[position] = day the bulb there lights up",
        "best = infinity",
        "left, right = 0, k + 1            # ends of the candidate window",
        "while right < n:",
        "    h = max(days[left], days[right])   # day both ends are lit",
        "    i = left + 1",
        "    while i < right and days[i] > h:   # middle must stay dark until h",
        "        i += 1",
        "    if i == right:                    # window survived the scan",
        "        best = min(best, h)",
        "        left = right",
        "    else:",
        "        left = i",
        "    right = left + k + 1",
        "return -1 if best == infinity else best",
      ],
      code: `def k_empty_slots(bulbs, k):
    n = len(bulbs)
    days = [0] * n
    for day, pos in enumerate(bulbs, 1):
        days[pos - 1] = day
    best = float("inf")
    left, right = 0, k + 1
    while right < n:
        h = max(days[left], days[right])
        i = left + 1
        while i < right and days[i] > h:
            i += 1
        if i == right:
            best = min(best, h)
            left = right
        else:
            left = i
        right = left + k + 1
    return -1 if best == float("inf") else best`,
      steps: [
        {
          title: "Invert bulbs into days",
          body:
            "Flip the data around: `days[p]` is the day the bulb at position p lights up - the inverse of `bulbs`. Position 1 lights on day 1, position 2 on day 3 and position 3 on day 2, so `days = [1, 3, 2]`.\n\nWhy invert? A window of `k + 2` positions (two lit ends plus k slots between) becomes valid exactly on day `h = max(days[left], days[right])` - provided every slot inside is still dark on day h.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 3, 2],
              indexLabels: ["p1", "p2", "p3"],
              caption: "index = position − 1 · value = day it lights",
            },
            { kind: "vars", items: [{ name: "k", value: "1" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Start window [0, k+1]",
          body:
            "The first candidate window has `left = 0` and `right = k + 1 = 2` - two ends with exactly one slot between them.\n\nThe day both ends are lit is `h = max(days[0], days[2]) = max(1, 2) = 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 3, 2],
              indexLabels: ["p1", "p2", "p3"],
              states: { 0: "active", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "k + 2 slots", tone: "amber" }],
            },
            { kind: "calc", label: "h = max(days[left], days[right])", left: "1", op: "max", right: "2", result: "2" },
          ],
        },
        {
          title: "Scan the middle: 3 > 2?",
          body:
            "The interior starts at `i = left + 1 = 1`. The window stays alive only while `days[i] > h`: here `3 > 2` is true, so slot 2 is still dark on day 2 and the scan advances to `i = 2`.\n\nIf some middle slot had a smaller day, the window would be dead - a bulb inside would already be lit on day h.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 3, 2],
              indexLabels: ["p1", "p2", "p3"],
              states: { 0: "active", 1: "compare", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "i", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "middle slot stays dark until day 2",
            },
          ],
        },
        {
          title: "i == right → window is valid",
          body:
            "The scan reached `right` without finding an earlier bulb: `i == right` is true. Both ends are lit on day 2 and the middle is still empty, so this window is genuinely valid.\n\nRecord it: `best = min(inf, 2) = 2`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 3, 2],
              indexLabels: ["p1", "p2", "p3"],
              states: { 0: "found", 1: "visited", 2: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "interior finished → window valid",
            },
            { kind: "calc", label: "best = min(best, h)", left: "∞", op: "min", right: "2", result: "2", verdict: "match" },
          ],
        },
        {
          title: "Slide: left = 2",
          body:
            "The right end is a lit bulb too, so it can serve as the left end of the next window: `left = right = 2`.\n\nNothing to the left of 2 needs to be revisited - its window is already scored.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 3, 2],
              indexLabels: ["p1", "p2", "p3"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "left", index: 2 }],
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }, { name: "left", value: "2" }] },
          ],
        },
        {
          title: "right = 4 → out of range",
          body:
            "The next window would end at `right = left + k + 1 = 2 + 1 + 1 = 4`, but positions only go up to index 2 (n = 3). The while loop stops.\n\nHad the interior scan failed at some i, the code would jump `left` to i instead: every window starting before i contains it and is already broken.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              label: "right = left + (k + 1)",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdict: "too-big",
              verdictText: "4 ≥ n = 3 → stop",
            },
            {
              kind: "array",
              label: "days",
              values: [1, 3, 2],
              indexLabels: ["p1", "p2", "p3"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "left", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "4" },
                { name: "right < n", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "No windows are left and `best` is 2, so the earliest day is 2.\n\nEach position is scanned as an interior slot at most once - windows only move forward - which is why the whole scan is O(n).",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 3, 2],
              indexLabels: ["p1", "p2", "p3"],
              states: { 0: "found", 1: "visited", 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
