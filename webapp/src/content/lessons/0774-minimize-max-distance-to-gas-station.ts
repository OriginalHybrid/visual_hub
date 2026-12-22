import type { Lesson } from "../../lib/types";

export const minimizeMaxDistanceToGasStation: Lesson = {
  question: 774,
  statement:
    "You are given the sorted positions of gas stations on a number line and an integer `k`. Add exactly `k` new stations anywhere between them, then look at the largest distance between two adjacent stations. Return the smallest value that largest distance can take. Answers within `10⁻⁶` of the true value are accepted.",
  example: {
    input: "stations = [1,2,3,4,5,6,7,8,9,10], k = 9",
    output: "0.50000",
    explanation: "Every gap of length 1 receives one station, so every gap becomes 1/2 = 0.5.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "greedy-scan",
      name: "Greedy, linear scan",
      tagline: "Give each station to the gap with the largest current piece, rescanning every gap each time.",
      time: "O(k · n)",
      space: "O(n)",
      pseudocode: [
        "gaps = [stations[i+1] - stations[i] for each pair]",
        "count = [0] * len(gaps)",
        "repeat k times:",
        "    i = gap with the largest gaps[i] / (count[i] + 1)",
        "    count[i] += 1",
        "return max(gaps[i] / (count[i] + 1))",
      ],
      code: `def minmax_gas_dist(stations, k):
    gaps = [stations[i + 1] - stations[i]
            for i in range(len(stations) - 1)]
    count = [0] * len(gaps)
    for _ in range(k):
        best = 0
        for i in range(len(gaps)):
            if gaps[i] / (count[i] + 1) > gaps[best] / (count[best] + 1):
                best = i
        count[best] += 1
    return max(g / (c + 1) for g, c in zip(gaps, count))`,
      steps: [
        {
          title: "Nine gaps of length 1",
          body:
            "Adding `c` stations inside a gap of length `g` splits it into `c + 1` pieces of `g / (c + 1)` - the largest piece is what the answer measures. So the whole state is the gap lengths plus how many stations each gap already got.\n\nHere every gap is `1`, and `count` starts at zero for all nine.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "stations", values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], states: { 0: "active", 9: "active" } },
            { kind: "array", label: "gaps", values: [1, 1, 1, 1, 1, 1, 1, 1, 1], caption: "stations[i+1] - stations[i]" },
            { kind: "array", label: "count", values: [0, 0, 0, 0, 0, 0, 0, 0, 0] },
          ],
        },
        {
          title: "First station: every gap scores 1.0",
          body:
            "For each gap compute `g / (count + 1)`: with `count = 0` and `g = 1` that is `1 / 1 = 1.0` everywhere. All nine ties, and the strict `>` keeps `best = 0`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "piece if chosen now", values: [1, 1, 1, 1, 1, 1, 1, 1, 1], states: { 0: "compare" }, pointers: [{ name: "best", index: 0 }] },
            { kind: "calc", label: "gap 0", left: "1", op: "/", right: "0 + 1", result: "1.0" },
          ],
        },
        {
          title: "Place it in gap 0 → piece 0.5",
          body:
            "`count[0]` becomes 1, so gap 0 now consists of two pieces of `1 / 2 = 0.5`. Its score dropped - the next station will go elsewhere.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "count", values: [1, 0, 0, 0, 0, 0, 0, 0, 0], states: { 0: "found" } },
            { kind: "calc", label: "gap 0 after the split", left: "1", op: "/", right: "1 + 1", result: "0.5" },
          ],
        },
        {
          title: "Second station: compare 0.5 with 1.0",
          body:
            "Gap 0 now scores 0.5, but the untouched gaps still score `1 / 1 = 1.0`. The scan finds `1.0 > 0.5`, so `best` moves to gap 1 - the greedy always feeds the largest piece.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "piece if chosen now", values: [0.5, 1, 1, 1, 1, 1, 1, 1, 1], states: { 0: "muted", 1: "compare" }, pointers: [{ name: "best", index: 1 }] },
            { kind: "calc", left: "1.0", op: ">", right: "0.5", result: "True", verdictText: "gap 1 wins" },
          ],
        },
        {
          title: "After 9 stations: every gap has one",
          body:
            "Each of the 9 stations went to an untouched gap, so `count = [1,1,1,1,1,1,1,1,1]` and every gap is split into two pieces of 0.5.\n\nThe scan inside the loop is the bottleneck: `k` stations × `n` gaps.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "count", values: [1, 1, 1, 1, 1, 1, 1, 1, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" } },
            { kind: "array", label: "pieces per gap", values: [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5] },
          ],
        },
        {
          title: "Return the largest piece: 0.5",
          body:
            "The maximum over all gaps is `0.5`. No arrangement can beat it here: 9 units of line split into 9 + 9 = 18 pieces forces some piece to be at least `9 / 18 = 0.5`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "0.5", sub: "9 gaps · 9 extra stations" }],
        },
      ],
    },
    {
      id: "greedy-heap",
      name: "Greedy, max-heap",
      tagline: "Same greedy, but a heap hands out the largest piece in O(log n) instead of rescanning.",
      time: "O((n + k) log n)",
      space: "O(n)",
      pseudocode: [
        "gaps = lengths between neighbors; count = zeros",
        "heap = [(-gaps[i], i)]; heapify",
        "repeat k times:",
        "    _, i = pop the largest piece",
        "    count[i] += 1",
        "    push (-(gaps[i] / (count[i] + 1)), i)",
        "return max(gaps[i] / (count[i] + 1))",
      ],
      code: `import heapq

def minmax_gas_dist(stations, k):
    gaps = [stations[i + 1] - stations[i] for i in range(len(stations) - 1)]
    count = [0] * len(gaps)
    heap = [(-g, i) for i, g in enumerate(gaps)]
    heapq.heapify(heap)
    for _ in range(k):
        _, i = heapq.heappop(heap)
        count[i] += 1
        heapq.heappush(heap, (-gaps[i] / (count[i] + 1), i))
    return max(g / (c + 1) for g, c in zip(gaps, count))`,
      steps: [
        {
          title: "Heap of negated pieces",
          body:
            "Python's heap is a min-heap, so store each piece **negated**: the most negative key is the largest piece. Initially every gap has one piece of `1`, stored as `-1`.\n\nEach entry is `(key, gap index)`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "heap keys (min at front)", values: [-1, -1, -1, -1, -1, -1, -1, -1, -1], caption: "one -1 per gap" },
            { kind: "vars", items: [{ name: "smallest key", value: "-1 = largest piece 1.0" }] },
          ],
        },
        {
          title: "Pop the largest piece: gap 0",
          body:
            "`heappop` returns `(-1, 0)`: gap 0 currently has the largest piece, `1.0`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "heap after pop", values: [-1, -1, -1, -1, -1, -1, -1, -1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "piece", value: "1.0" }] },
          ],
        },
        {
          title: "Reinsert gap 0 at 0.5",
          body:
            "Gap 0 now has `count = 1`, so its piece is `1 / (1 + 1) = 0.5` and its key is `-0.5`. Push it back - the heap stays a valid max-heap of pieces.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "count", values: [1, 0, 0, 0, 0, 0, 0, 0, 0], states: { 0: "found" } },
            { kind: "calc", left: "1", op: "/", right: "1 + 1", result: "0.5" },
            { kind: "array", label: "heap keys", values: [-1, -1, -1, -1, -1, -1, -1, -1, -0.5], states: { 8: "found" } },
          ],
        },
        {
          title: "Next pop: an untouched gap",
          body:
            "`-1 < -0.5`, so gap 0 is no longer the front - gap 1 pops next with piece `1.0`. One pop and one push per station, each O(log n).",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "heap keys", values: [-1, -1, -1, -1, -1, -1, -1, -1, -0.5], states: { 0: "active", 8: "muted" }, caption: "front of the min-heap = largest piece" },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "After 9 stations: all pieces 0.5",
          body:
            "Exactly like the scan version, each station lands in a fresh gap, ending with `count = [1]*9`. The heap keys are all `-0.5`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "heap keys", values: [-0.5, -0.5, -0.5, -0.5, -0.5, -0.5, -0.5, -0.5, -0.5] },
            { kind: "array", label: "pieces per gap", values: [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5] },
          ],
        },
        {
          title: "Return 0.5",
          body:
            "The maximum piece is `0.5`. The heap made each decision cheap, but the loop still runs `k` times - for huge `k` even `O(k log n)` is too slow.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "0.5", sub: "O((n + k) log n)" }],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search on the answer",
      tagline: "Guess a maximum distance M, count the stations needed to enforce it, and let feasibility squeeze the range.",
      time: "O(n · log(range / 1e-6))",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, stations[-1] - stations[0]",
        "while right - left > 1e-6:",
        "    mid = (left + right) / 2",
        "    needed = sum(ceil(gap / mid) - 1 for each gap)",
        "    if needed <= k:",
        "        right = mid",
        "    else:",
        "        left = mid",
        "return left",
      ],
      code: `import math

def minmax_gas_dist(stations, k):
    left, right = 0.0, float(stations[-1] - stations[0])
    while right - left > 1e-6:
        mid = (left + right) / 2
        needed = sum(math.ceil((stations[i + 1] - stations[i]) / mid) - 1
                     for i in range(len(stations) - 1))
        if needed <= k:
            right = mid
        else:
            left = mid
    return left`,
      steps: [
        {
          title: "Bounds: 0 and the widest possible gap",
          body:
            "The answer lies between 0 and the full span `10 - 1 = 9` (putting no station anywhere can never do better than that). Binary search keeps an interval `[left, right]` that always contains the true answer.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "stations", values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], states: { 0: "active", 9: "active" } },
            { kind: "vars", items: [{ name: "left", value: "0.0" }, { name: "right", value: "9.0" }, { name: "k", value: "9" }] },
          ],
        },
        {
          title: "mid = (0 + 9) / 2 = 4.5",
          body:
            "Probe the middle of the interval: `mid = 4.5`. The question for every probe is the same: *can we make every gap ≤ mid with at most k stations?*",
          pseudoLine: 3,
          codeLine: 6,
          visual: [{ kind: "calc", left: "(0 + 9)", op: "/", right: "2", result: "4.5" }],
        },
        {
          title: "Count stations needed at 4.5",
          body:
            "A gap of length `g` becomes `ceil(g / mid)` pieces, which takes `ceil(g / mid) - 1` new stations. For `g = 1` and `mid = 4.5`: `1 / 4.5 = 0.222…`, `ceil` gives 1 piece, so **0** stations.\n\nEvery gap is the same, so the total is 0.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "one gap", left: "1", op: "/", right: "4.5", result: "0.222…", verdictText: "ceil = 1 piece → 0 new stations" },
            { kind: "vars", items: [{ name: "needed", value: "9 × 0 = 0" }] },
          ],
        },
        {
          title: "0 ≤ 9 → feasible → right = 4.5",
          body:
            "We need at most the 9 stations we have, so 4.5 is achievable - the answer could be smaller. Discard the upper half: `right = 4.5`.\n\nThe next probes 2.25 and 1.125 also need 0 stations, so `right` keeps halving.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "0", op: "≤", right: "9", result: "True", verdict: "match", verdictText: "shrink right" },
            { kind: "vars", items: [{ name: "left", value: "0.0" }, { name: "right", value: "4.5", state: "new" }] },
          ],
        },
        {
          title: "mid = 0.5625 → 9 stations needed",
          body:
            "After `right = 1.125`, the probe is `mid = (0 + 1.125) / 2 = 0.5625`. Now `1 / 0.5625 = 1.777…`, `ceil` gives 2 pieces, so each gap needs 1 station: `9 × 1 = 9`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid", left: "(0 + 1.125)", op: "/", right: "2", result: "0.5625" },
            { kind: "calc", label: "one gap", left: "1", op: "/", right: "0.5625", result: "1.777…", verdictText: "ceil = 2 pieces → 1 new station" },
            { kind: "vars", items: [{ name: "needed", value: "9 × 1 = 9" }] },
          ],
        },
        {
          title: "9 ≤ 9 → still feasible → right = 0.5625",
          body:
            "Exactly 9 stations are enough, so 0.5625 is achievable: `right = 0.5625`. Notice we never *place* the stations - counting them is enough to decide feasibility.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "9", op: "≤", right: "9", result: "True", verdict: "match", verdictText: "shrink right" },
            { kind: "vars", items: [{ name: "left", value: "0.0" }, { name: "right", value: "0.5625", state: "new" }] },
          ],
        },
        {
          title: "mid = 0.28125 → 27 stations needed",
          body:
            "Next probe `(0 + 0.5625) / 2 = 0.28125`. Now `1 / 0.28125 = 3.555…`, `ceil` gives 4 pieces, so each gap needs 3 stations: `9 × 3 = 27`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid", left: "(0 + 0.5625)", op: "/", right: "2", result: "0.28125" },
            { kind: "calc", label: "one gap", left: "1", op: "/", right: "0.28125", result: "3.555…", verdictText: "ceil = 4 pieces → 3 new stations" },
            { kind: "vars", items: [{ name: "needed", value: "9 × 3 = 27" }] },
          ],
        },
        {
          title: "27 > 9 → infeasible → left = 0.28125",
          body:
            "27 stations exceed the 9 we have, so 0.28125 is impossible: the answer must be larger. `left = 0.28125`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "27", op: ">", right: "9", result: "True", verdict: "too-big", verdictText: "raise left" },
            { kind: "vars", items: [{ name: "left", value: "0.28125", state: "new" }, { name: "right", value: "0.5625" }] },
          ],
        },
        {
          title: "Halve until the interval is tiny → 0.5",
          body:
            "Every further probe repeats the pattern: values above 0.5 need only 9 stations, values below 0.5 need 18 or more. So `left` climbs toward 0.5 from below and `right` descends toward it from above.\n\nWhen `right - left ≤ 10⁻⁶` the loop stops and returns `left ≈ 0.5` - well inside the accepted tolerance.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "vars", items: [{ name: "left", value: "≈ 0.499999…" }, { name: "right", value: "≈ 0.500001…" }, { name: "right - left", value: "≤ 1e-6" }] },
            { kind: "answer", label: "return", value: "0.50000", sub: "O(n log(range / 1e-6)) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
