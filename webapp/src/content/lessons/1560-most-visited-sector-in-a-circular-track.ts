import type { Lesson } from "../../lib/types";

export const mostVisitedSectorInACircularTrack: Lesson = {
  question: 1560,
  statement:
    "A marathon runs on a circular track of `n` sectors numbered `1` to `n`, always moving forward and wrapping from `n` back to `1`. It starts at sector `rounds[0]`, and round `i` ends at sector `rounds[i]`. Return the most visited sectors, sorted in ascending order.",
  example: {
    input: "n = 4, rounds = [1,3,1,2]",
    output: "[1,2]",
    explanation:
      "The visited order is 1 → 2 → 3 → 4 → 1 → 2. Sectors 1 and 2 are each visited twice, while 3 and 4 are visited once.",
  },
  tags: ["Array", "Simulation"],
  approaches: [
    {
      id: "walk-every-step",
      name: "Walk every step",
      tagline: "Simulate the marathon one sector at a time and tally how often each sector is entered.",
      time: "O(n · m)",
      space: "O(n)",
      pseudocode: [
        "visits = [0] * (n + 1)          # 1-indexed sectors",
        "pos = rounds[0]",
        "visits[pos] = 1                # the start counts once",
        "for target in rounds[1:]:",
        "    while pos != target:",
        "        pos = pos % n + 1      # enter the next sector",
        "        visits[pos] += 1",
        "best = max(visits[1:])",
        "return [s for s in 1..n if visits[s] == best]",
      ],
      code: `def most_visited(n, rounds):
    visits = [0] * (n + 1)
    pos = rounds[0]
    visits[pos] = 1
    for target in rounds[1:]:
        while pos != target:
            pos = pos % n + 1
            visits[pos] += 1
    best = max(visits[1:])
    return [s for s in range(1, n + 1) if visits[s] == best]`,
      steps: [
        {
          title: "One counter per sector",
          body:
            "`visits[s]` counts how many times sector `s` is entered. The marathon begins at `rounds[0] = 1`, so that sector is counted once right away - the start counts, then every sector you enter counts.\n\nWith `n = 4` there are four counters, all zero except the start.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "track",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "pos", index: 0 }],
            },
            { kind: "bars", label: "visits", values: [1, 0, 0, 0] },
            { kind: "vars", items: [{ name: "pos", value: "1" }] },
          ],
        },
        {
          title: "Round 1: 1 → 2",
          body:
            "Round 1 must reach sector 3, so we enter sectors one at a time. From 1 the next sector is `1 % 4 + 1 = 2`.\n\nSector 2 is entered once, so `visits[2]` goes from 0 to 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "track",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "pos", index: 1 }],
            },
            { kind: "bars", label: "visits", values: [1, 1, 0, 0] },
            { kind: "calc", label: "next sector", left: "1 % 4", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Round 1 ends at sector 3",
          body:
            "`2 % 4 + 1 = 3`, which is exactly round 1's target, so the inner `while` stops and `visits[3]` stays at 1.\n\nRound 2 begins here, and its target is `rounds[2] = 1` - behind us on the circle.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "track",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "pos", index: 2 }],
            },
            { kind: "bars", label: "visits", values: [1, 1, 1, 0] },
          ],
        },
        {
          title: "Round 2: 3 → 4",
          body:
            "The target is 1, so we keep moving forward: `3 % 4 + 1 = 4`. The modulo is what makes the track circular - after `n` comes 1 again.\n\n`visits[4]` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "track",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "pos", index: 3 }],
            },
            { kind: "bars", label: "visits", values: [1, 1, 1, 1] },
            { kind: "calc", label: "next sector", left: "3 % 4", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "4 % 4 + 1 = 1",
          body:
            "From the last sector we wrap to the first: `4 % 4 = 0`, then `+ 1 = 1`. That is round 2's target, so the round ends.\n\nSector 1 is entered for the second time: `visits[1] = 1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "track",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "pos", index: 0 }],
            },
            { kind: "bars", label: "visits", values: [2, 1, 1, 1] },
            { kind: "calc", label: "next sector", left: "4 % 4", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Round 3: 1 → 2",
          body:
            "The last round ends at sector 2: `1 % 4 + 1 = 2`. `visits[2]` becomes 2, and the marathon is over.\n\nFinal counts: sector 1 → 2, sector 2 → 2, sector 3 → 1, sector 4 → 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "track",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "active", 2: "visited", 3: "visited" },
              pointers: [{ name: "pos", index: 1 }],
            },
            { kind: "bars", label: "visits", values: [2, 2, 1, 1] },
            { kind: "calc", label: "next sector", left: "1 % 4", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Find the maximum count",
          body:
            "`best = max(visits[1:]) = 2`. Two sectors tie at the top, so both are winners.\n\nGetting here took 5 sector entries (1 → 2 → 3 → 4 → 1 → 2). One round can sweep almost the whole track, so the simulation costs `O(n · m)`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "bars", label: "visits", values: [2, 2, 1, 1], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Collect the winners",
          body:
            "Scan sectors 1..n and keep those with `visits[s] == best`: sectors 1 and 2, already in ascending order.\n\nCorrect - but there is a much smarter way to get the same answer.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "track",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "the sectors visited twice" },
          ],
        },
      ],
    },
    {
      id: "difference-array",
      name: "Range counting",
      tagline: "Each round is an arc: mark +1 where it starts and -1 after it ends, then sweep once.",
      time: "O(n + m)",
      space: "O(n)",
      pseudocode: [
        "delta = [0] * (n + 2)",
        "for a, b in pairs(rounds):",
        "    if a < b:                # no wrap",
        "        delta[a + 1] += 1",
        "        delta[b + 1] -= 1",
        "    else:                    # wraps past n",
        "        delta[1] += 1",
        "        delta[b + 1] -= 1",
        "        delta[a + 1] += 1",
        "visits, cur = [0] * (n + 1), 0",
        "for s in 1..n:",
        "    cur += delta[s]",
        "    visits[s] = cur",
        "visits[rounds[0]] += 1",
        "best = max(visits[1:])",
        "return [s for s in 1..n if visits[s] == best]",
      ],
      code: `def most_visited(n, rounds):
    delta = [0] * (n + 2)
    for a, b in zip(rounds, rounds[1:]):
        if a < b:
            delta[a + 1] += 1
            delta[b + 1] -= 1
        else:
            delta[1] += 1
            delta[b + 1] -= 1
            delta[a + 1] += 1
    visits = [0] * (n + 1)
    cur = 0
    for s in range(1, n + 1):
        cur += delta[s]
        visits[s] = cur
    visits[rounds[0]] += 1
    best = max(visits[1:])
    return [s for s in range(1, n + 1) if visits[s] == best]`,
      steps: [
        {
          title: "Mark ranges, not steps",
          body:
            "Each round covers one contiguous arc of the circle, so instead of stepping through it we can mark where it starts with `+1` and where it ends with `-1`, placed just after the last sector.\n\nA prefix-sum sweep then turns the marks into coverage counts - `O(n + m)` work in total.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "delta",
              values: [0, 0, 0, 0],
              indexLabels: [1, 2, 3, 4],
              caption: "one marker slot per sector",
            },
          ],
        },
        {
          title: "Round 1 covers 2 and 3",
          body:
            "Round 1 runs 1 → 3, entering sectors 2 and 3. Since `a = 1 < b = 3`, `delta[2] += 1` opens the range and `delta[3 + 1] -= 1` closes it right after sector 3.\n\nRead as a running sum that is +1 at sector 2, still +1 at sector 3, and back to 0 at sector 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "track covered",
              values: [1, 2, 3, 4],
              states: { 1: "active", 2: "active" },
            },
            {
              kind: "array",
              label: "delta",
              values: [0, 1, 0, -1],
              indexLabels: [1, 2, 3, 4],
              states: { 1: "active", 3: "out" },
            },
            { kind: "vars", items: [{ name: "a", value: "1" }, { name: "b", value: "3" }] },
          ],
        },
        {
          title: "Round 2 wraps: mark both pieces",
          body:
            "Round 2 runs 3 → 1, entering 4 then 1. Now `a = 3 > b = 1`, so the arc splits in two: `delta[1] += 1` and `delta[2] -= 1` for the piece ending at 1, plus `delta[4] += 1` for the piece that runs to the end of the track.\n\nWatch the marks merge: `delta` is now `[1, 0, 0, 0]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "track covered",
              values: [1, 2, 3, 4],
              states: { 0: "active", 3: "active" },
            },
            {
              kind: "array",
              label: "delta",
              values: [1, 0, 0, 0],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "active", 1: "compare", 3: "compare" },
            },
            { kind: "vars", items: [{ name: "a", value: "3" }, { name: "b", value: "1" }] },
          ],
        },
        {
          title: "Round 3 covers 2",
          body:
            "Round 3 runs 1 → 2: `delta[2] += 1` and `delta[3] -= 1`.\n\nFinal markers: `delta = [1, 1, -1, 0]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "track covered",
              values: [1, 2, 3, 4],
              states: { 1: "active" },
            },
            {
              kind: "array",
              label: "delta",
              values: [1, 1, -1, 0],
              indexLabels: [1, 2, 3, 4],
              states: { 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "Sweep: running coverage",
          body:
            "Walk positions 1..4 accumulating `cur += delta[s]`: 1, then 2, then 1, then 1.\n\nThose are the visit counts before counting the start: sector 1 is covered by round 2's wrapped piece, sector 2 by rounds 1 and 3, and so on.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "visits so far",
              values: [1, 2, 1, 1],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "Add the starting sector",
          body:
            "The start at sector 1 is visited even before any round, so `visits[1] = 1 + 1 = 2`.\n\nThe counts are now `[2, 2, 1, 1]`, exactly what the step-by-step simulation produced.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "bars", label: "visits", values: [2, 2, 1, 1] },
            { kind: "calc", label: "visits[1]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Take the max sectors",
          body:
            "`best = 2`, so the answer is `[1, 2]`.\n\nNo sector was ever stepped through one by one - the work is one marker pair per round plus a single sweep.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            { kind: "bars", label: "visits", values: [2, 2, 1, 1], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "O(n + m) time" },
          ],
        },
      ],
    },
    {
      id: "endpoints-only",
      name: "Endpoints only",
      tagline: "Full laps treat every sector equally - only the walk from the first sector to the last matters.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "start, end = rounds[0], rounds[-1]",
        "if start <= end:",
        "    return [start, start + 1, ..., end]",
        "return [1, 2, ..., end] + [start, start + 1, ..., n]",
      ],
      code: `def most_visited(n, rounds):
    start, end = rounds[0], rounds[-1]
    if start <= end:
        return list(range(start, end + 1))
    return list(range(1, end + 1)) + list(range(start, n + 1))`,
      steps: [
        {
          title: "The race is one continuous walk",
          body:
            "Each round starts where the previous one ended, so the marathon is a single forward walk from `rounds[0] = 1` to `rounds[-1] = 2`.\n\nIts legs are 1 → 3 (2 steps), 3 → 1 (2 steps, wrapping) and 1 → 2 (1 step): 5 steps in total.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "rounds",
              values: [1, 3, 1, 2],
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1" },
                { name: "end", value: "2" },
                { name: "steps", value: "2 + 2 + 1 = 5" },
              ],
            },
          ],
        },
        {
          title: "Full laps cancel out",
          body:
            "5 steps on a 4-sector track is one full lap plus 1 extra step. A full lap enters every sector exactly once, so it adds the same +1 to all counts - it can never change which sector is the maximum.\n\nOnly the leftover matters.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "laps", left: "5", op: "//", right: "4", result: "1" },
            { kind: "vars", items: [{ name: "leftover", value: "5 % 4 = 1" }] },
            { kind: "bars", label: "extra from laps", values: [1, 1, 1, 1] },
          ],
        },
        {
          title: "The leftover arc wins",
          body:
            "The last partial lap starts at 1 and takes 1 more step, ending at 2. Every sector on this arc - both ends included - gets one extra visit.\n\nSo the winners are exactly the sectors from `start` to `end`, walking forward: here 1 and 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "track",
              values: [1, 2, 3, 4],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active" },
            },
          ],
        },
        {
          title: "Compare start and end",
          body:
            "`start = 1` and `end = 2`. Since `start <= end`, the arc does not wrap and is the single range `[start, end]`.\n\n`list(range(1, 3))` is `[1, 2]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "answer sectors",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
            },
            { kind: "vars", items: [{ name: "start", value: "1" }, { name: "end", value: "2" }] },
          ],
        },
        {
          title: "If start > end, the arc wraps",
          body:
            "Suppose `n = 5` and `rounds = [4, 2]`: the walk goes 4 → 5 → 1 → 2. Now `start = 4 > end = 2`, so the answer is `[1, 2]` (the part up to `end`) followed by `[4, 5]` (the part from `start` to `n`).\n\nThe code returns both ranges concatenated - already sorted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "track",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "found" },
              caption: "wrapped arc: 4 → 5 → 1 → 2",
            },
          ],
        },
        {
          title: "Back to the example: [1, 2]",
          body:
            "For `n = 4, rounds = [1,3,1,2]` the first branch applies and returns `[1, 2]` - the same answer as both earlier approaches, in `O(n)` time and `O(1)` extra space.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [{ kind: "answer", label: "return", value: "[1, 2]", sub: "start = 1, end = 2" }],
        },
      ],
    },
  ],
};
