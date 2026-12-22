import type { Lesson } from "../../lib/types";

export const eliminateMaximumNumberOfMonsters: Lesson = {
  question: 1921,
  statement:
    "You are defending a city from `n` monsters. Monster `i` starts `dist[i]` units away and closes in at `speed[i]` units per minute. Your weapon eliminates one monster at the start of each minute (minute 0, 1, 2, ...), and if any monster reaches the city the game ends. Return the maximum number of monsters you can eliminate.",
  example: {
    input: "dist = [1, 3, 4], speed = [1, 1, 1]",
    output: "3",
    explanation:
      "The monsters arrive after 1, 3 and 4 minutes, so shooting one at each of minutes 0, 1 and 2 eliminates all three before any reaches the city.",
  },
  tags: ["Array", "Greedy", "Sorting"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate every minute",
      tagline: "Each minute, rescan all monsters and shoot the one that arrives soonest.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "alive = [True] * n, minute = 0",
        "while minute < n:",
        "    target = alive monster with smallest (dist - 1) // speed",
        "    if (dist[target] - 1) // speed[target] < minute:",
        "        return minute        # it already reached the city",
        "    alive[target] = False",
        "    minute += 1",
        "return minute",
      ],
      code: `def eliminate_maximum(dist, speed):
    n = len(dist)
    alive = [True] * n
    minute = 0
    while minute < n:
        target = min((i for i in range(n) if alive[i]),
                     key=lambda i: (dist[i] - 1) // speed[i])
        if (dist[target] - 1) // speed[target] < minute:
            return minute
        alive[target] = False
        minute += 1
    return minute`,
      steps: [
        {
          title: "The last safe minute",
          body:
            "A monster `d` away moving `s` per minute reaches the city after `d / s` minutes. We shoot at the start of a minute, so the last safe shot is at minute `ceil(d / s) - 1`, which for integers is exactly `(d - 1) // s`.\n\nFor monster 0 with `dist = 3` and `speed = 5`: `(3 - 1) // 5 = 0`. It must be shot at minute 0 - there is no later chance.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "dist", values: [3, 2, 4], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "speed", values: [5, 3, 2] },
            {
              kind: "calc",
              label: "last safe minute",
              left: "(3 − 1)",
              op: "//",
              right: "5",
              result: "0",
            },
          ],
        },
        {
          title: "Minute 0: nearest monster",
          body:
            "Scan every alive monster and compute its deadline: monster 0 → `(3 - 1) // 5 = 0`, monster 1 → `(2 - 1) // 3 = 0`, monster 2 → `(4 - 1) // 2 = 1`.\n\nThe smallest is 0 - a tie between monsters 0 and 1, and the scan keeps the first. So `target = 0`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "latest = (dist − 1) // speed",
              values: [0, 0, 1],
              states: { 0: "active", 1: "compare", 2: "muted" },
              pointers: [{ name: "target", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "minute", value: "0" },
                { name: "alive", value: "3" },
                { name: "latest[target]", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "0 < 0? No → safe",
          body:
            "The check is `latest[target] < minute`: has the target already arrived? `0 < 0` is false, so at minute 0 it is still outside the city.\n\nWe are allowed to shoot it now.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "latest",
              values: [0, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "target", index: 0 }],
            },
            { kind: "calc", left: "0", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "Shoot monster 0 → minute 1",
          body:
            "Eliminate it and advance the clock: `alive[0] = False`, `minute = 1`.\n\nOne monster is down.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [3, 2, 4],
              states: { 0: "out" },
              pointers: [{ name: "shot", index: 0, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "minute", value: "1" },
                { name: "killed", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Minute 1: rescan survivors",
          body:
            "Alive monsters are 1 and 2, with deadlines `(2 - 1) // 3 = 0` and `(4 - 1) // 2 = 1`.\n\nThe smallest is 0, so `target = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "latest",
              values: [0, 0, 1],
              states: { 0: "out", 1: "active", 2: "muted" },
              pointers: [{ name: "target", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "minute", value: "1" },
                { name: "alive", value: "2" },
                { name: "latest[target]", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "0 < 1 → too late",
          body:
            "`latest[target] < minute` is `0 < 1` - true. Monster 1 needed to be shot by minute 0, but the clock already reads 1: it has reached the city.\n\nThe game is over.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "latest",
              values: [0, 0, 1],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "target", index: 1 }],
            },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True" },
          ],
        },
        {
          title: "Return the kills: 1",
          body:
            "Only one monster was eliminated, at minute 0, so `return minute` gives 1.\n\nThis scan is repeated every minute - O(n) work per minute, O(n²) overall. Sorting the deadlines once will do much better.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "one shot before the city fell" }],
        },
      ],
    },
    {
      id: "sort-arrival",
      name: "Sort by arrival time",
      tagline: "Compute every deadline once, sort them, and shoot in that order.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "latest = [(d - 1) // s for d, s in zip(dist, speed)]",
        "latest.sort()",
        "killed = 0",
        "for t in latest:",
        "    if t < killed:          # arrived before we could shoot it",
        "        break",
        "    killed += 1",
        "return killed",
      ],
      code: `def eliminate_maximum(dist, speed):
    latest = [(d - 1) // s for d, s in zip(dist, speed)]
    latest.sort()
    killed = 0
    for t in latest:
        if t < killed:
            break
        killed += 1
    return killed`,
      steps: [
        {
          title: "Deadline per monster",
          body:
            "Each monster has one number that matters: `(d - 1) // s`, the last minute it can be shot. For monster 0: `(1 - 1) // 1 = 0`.\n\nRepeating for `dist = [1, 3, 4]` and `speed = [1, 1, 1]` gives the deadlines `[0, 2, 3]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "dist", values: [1, 3, 4], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "speed", values: [1, 1, 1] },
            {
              kind: "calc",
              label: "last safe minute",
              left: "(1 − 1)",
              op: "//",
              right: "1",
              result: "0",
            },
          ],
        },
        {
          title: "Sort: [0, 2, 3]",
          body:
            "Sorting puts the most urgent monster first. This order is safe: if even the earliest deadline cannot be met, no other order could have saved the game - and shooting a less urgent monster first only wastes time.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "latest (sorted)",
              values: [0, 2, 3],
              states: { 0: "active" },
              caption: "earliest deadline first",
            },
          ],
        },
        {
          title: "Minute 0: 0 < 0?",
          body:
            "`killed` counts the shots already taken, and the current minute equals `killed`. For the first monster `t = 0`: `0 < 0` is false, so it can still be shot.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "latest",
              values: [0, 2, 3],
              pointers: [{ name: "t", index: 0 }],
            },
            { kind: "calc", left: "0", op: "<", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "killed", value: "0" }] },
          ],
        },
        {
          title: "Shoot → killed = 1",
          body: "The monster is eliminated and `killed` becomes 1. The next minute begins.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "latest",
              values: [0, 2, 3],
              states: { 0: "out" },
              pointers: [{ name: "t", index: 1 }],
            },
            { kind: "vars", items: [{ name: "killed", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Minute 1: 2 < 1?",
          body:
            "Next deadline is `t = 2`. `2 < 1` is false - still ahead of us - so shoot it too: `killed = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "latest",
              values: [0, 2, 3],
              states: { 0: "out" },
              pointers: [{ name: "t", index: 1 }],
            },
            { kind: "calc", left: "2", op: "<", right: "1", result: "False" },
            { kind: "vars", items: [{ name: "killed", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Minute 2: 3 < 2?",
          body:
            "Last monster, `t = 3`, minute 2: `3 < 2` is false. Shoot it - `killed = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "latest",
              values: [0, 2, 3],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "t", index: 2 }],
            },
            { kind: "calc", left: "3", op: "<", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "killed", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Every monster eliminated",
          body:
            "The loop ends and `return killed` gives 3.\n\nWhen a deadline is smaller than the minute, the loop `break`s instead: with `dist = [3, 2, 4]` and `speed = [5, 3, 2]` the sorted deadlines are `[0, 0, 1]`, and at minute 1 we would see `0 < 1` → break → return 1.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why this greedy is optimal",
            text: "At minute m at most m monsters can have been shot. If the (m+1)-th earliest deadline is below m, some monster has already arrived, no matter the order. Shooting in deadline order avoids that as long as possible.",
          },
          visual: [
            {
              kind: "array",
              label: "latest",
              values: [0, 2, 3],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "answer", label: "return", value: "3", sub: "all monsters shot · O(n log n)" },
          ],
        },
      ],
    },
    {
      id: "counting-buckets",
      name: "Counting buckets",
      tagline: "Deadlines beyond n never bind, so count them in buckets and sweep the minutes once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(dist)",
        "bucket = [0] * n",
        "for d, s in zip(dist, speed):",
        "    bucket[min((d - 1) // s, n - 1)] += 1",
        "due = 0",
        "for minute in range(n):",
        "    if due > minute:     # a monster with an earlier deadline is alive",
        "        return minute",
        "    due += bucket[minute]",
        "return n",
      ],
      code: `def eliminate_maximum(dist, speed):
    n = len(dist)
    bucket = [0] * n
    for d, s in zip(dist, speed):
        bucket[min((d - 1) // s, n - 1)] += 1
    due = 0
    for minute in range(n):
        if due > minute:
            return minute
        due += bucket[minute]
    return n`,
      steps: [
        {
          title: "Deadlines, capped at n − 1",
          body:
            "The game lasts at most `n` minutes, so a deadline of `n - 1` or more never actually binds - cap it. With `dist = [1, 1, 2, 3]`, `speed = [1, 1, 1, 1]` and `n = 4` the deadlines are `[0, 0, 1, 2]`, all below the cap 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "dist", values: [1, 1, 2, 3] },
            { kind: "array", label: "speed", values: [1, 1, 1, 1] },
            {
              kind: "array",
              label: "latest (capped)",
              values: [0, 0, 1, 2],
              caption: "cap = n − 1 = 3 · nothing changed here",
            },
          ],
        },
        {
          title: "Bucket the deadlines",
          body:
            "`bucket[t]` counts monsters that can only be shot up to minute `t`: two need minute 0, one needs minute 1, one needs minute 2.\n\nReading it left to right tells us how many monsters are already due.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bucket · monsters per deadline",
              values: [2, 1, 1, 0],
              indexLabels: ["0", "1", "2", "3"],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "due", value: "0" }, { name: "minute", value: "0" }] },
          ],
        },
        {
          title: "Minute 0: 0 > 0?",
          body:
            "At the start of minute 0 nothing has expired yet: `due = 0`. The check `due > minute` is `0 > 0` - false, so we are still safe.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [2, 1, 1, 0],
              pointers: [{ name: "minute", index: 0 }],
            },
            { kind: "calc", left: "0", op: ">", right: "0", result: "False" },
          ],
        },
        {
          title: "Add bucket[0] → due = 2",
          body:
            "Two monsters have deadline 0, so after minute 0 they are due: `due = 0 + 2 = 2`. One of them can be shot this minute, the other cannot.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [2, 1, 1, 0],
              states: { 0: "found" },
              pointers: [{ name: "minute", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "due", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Minute 1: 2 > 1 → lost",
          body:
            "One minute has passed and only one monster could be shot, but two were already due. `2 > 1` is true - a monster reached the city.\n\nThe number of monsters shot so far is exactly `minute`, so return 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [2, 1, 1, 0],
              states: { 0: "out" },
              pointers: [{ name: "minute", index: 1 }],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True" },
            { kind: "vars", items: [{ name: "due", value: "2" }, { name: "shot", value: "1" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "For `dist = [1, 3, 4]` the buckets would be `[1, 0, 2]`: minute 0 → `0 > 0` false, due 1; minute 1 → `1 > 1` false; minute 2 → `1 > 2` false - the sweep finishes and returns `n = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why O(n)",
            text: "Each monster is bucketed once and each minute is visited once - linear time, at the price of an n-sized bucket array.",
          },
          visual: [{ kind: "answer", label: "return", value: "1", sub: "two monsters were due, only one could be shot" }],
        },
      ],
    },
  ],
};
