import type { Lesson } from "../../lib/types";

export const maximumPopulationYear: Lesson = {
  question: 1854,
  statement:
    "You are given a 2D integer array `logs` where `logs[i] = [birth, death]` is one person's lifetime. A person counts toward year `x`'s population when `birth <= x < death` - the death year itself is excluded. Return the earliest year that had the maximum population.",
  example: {
    input: "logs = [[1993, 1999], [2000, 2010]]",
    output: "1993",
    explanation:
      "The population is 1 from 1993 to 1998 and again from 2000 to 2009, so the maximum is 1 and its earliest year is 1993.",
  },
  tags: ["Array", "Counting", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force-years",
      name: "Brute force: test every year",
      tagline: "For each of the 101 possible years, count every log that contains it.",
      time: "O(n · 101)",
      space: "O(1)",
      pseudocode: [
        "best, best_year = 0, 0",
        "for year in range(1950, 2051):",
        "    alive = 0",
        "    for birth, death in logs:",
        "        if birth <= year < death:",
        "            alive += 1",
        "    if alive > best:",
        "        best, best_year = alive, year",
        "return best_year",
      ],
      code: `def max_population(logs):
    best, best_year = 0, 0
    for year in range(1950, 2051):
        alive = 0
        for birth, death in logs:
            if birth <= year < death:
                alive += 1
        if alive > best:
            best, best_year = alive, year
    return best_year`,
      steps: [
        {
          title: "101 years to test",
          body:
            "Years are bounded by 1950 and 2050, so the answer is one of just **101 years**. The most literal solution: test each year, count who is alive, keep the best.\n\nA person born in `b` and dead in `d` is alive when `b <= year < d` - the death year is excluded. Start with `best = 0`, `best_year = 0` and `year = 1950`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1993, 1999],
                [2000, 2010],
              ],
              caption: "one row per person: [birth, death]",
            },
            {
              kind: "vars",
              items: [
                { name: "year", value: "1950" },
                { name: "alive", value: "0" },
                { name: "best", value: "0" },
                { name: "best_year", value: "–" },
              ],
            },
          ],
        },
        {
          title: "1993: first log counts",
          body:
            "Years 1950-1992 all give `alive = 0`, so nothing has been recorded yet when the scan reaches 1993. Check each log: `1993` is in `[1993, 1999)` because `1993 <= 1993 < 1999`, so this person counts. It is not in `[2000, 2010)`.\n\nThat leaves `alive = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1993, 1999],
                [2000, 2010],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "year", value: "1993" },
                { name: "alive", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "1 > 0 → record 1993",
          body:
            "Compare with the best so far: `alive = 1 > best = 0`, so update `best = 1` and `best_year = 1993`.\n\nThe comparison is strict on purpose - only a strictly larger population may replace the year, so the earliest year survives every tie.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1993, 1999],
                [2000, 2010],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "alive", value: "1" },
                { name: "best", value: "1", state: "found" },
                { name: "best_year", value: "1993", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1994-1998: tie, no update",
          body:
            "The same person is alive for the next five years, so `alive = 1` each time. But `1 > 1` is false - a tie is not an improvement - so `best_year` remains 1993.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why strict > matters",
            text: "With >= the latest year of the maximum would win. Strict > keeps the first one, which is exactly the earliest-year requirement.",
          },
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1993, 1999],
                [2000, 2010],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "year", value: "1998" },
                { name: "alive", value: "1" },
                { name: "best", value: "1" },
                { name: "best_year", value: "1993", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1999: death year excluded",
          body:
            "1999 is the first person's death year. The lifetime is half-open: `1999 < 1999` is false, so they are **not** alive in 1999. `alive` drops to 0, and `0 > 1` fails.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1993, 1999],
                [2000, 2010],
              ],
              states: { "0,0": "visited", "0,1": "active", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "year", value: "1999" },
                { name: "alive", value: "0", state: "muted" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "2000: second birth → 1",
          body:
            "In 2000 the second person is born: `2000` is in `[2000, 2010)` but not in `[1993, 1999)`, so `alive = 1` again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1993, 1999],
                [2000, 2010],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "year", value: "2000" },
                { name: "alive", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Tie again: 1 > 1 fails",
          body:
            "Compare once more: `alive = 1` is not greater than `best = 1`, so `best_year` stays **1993**. The later year never overwrites an equal earlier one.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "alive", value: "1" },
                { name: "best", value: "1" },
                { name: "best_year", value: "1993", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Scan ends → return 1993",
          body:
            "After 2010 nobody is alive, and every remaining year gives `alive = 0`. The loop finishes at 2050 with `best = 1`, so return `best_year = 1993`.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Every year re-checks every log: 101 × n membership tests. The population only changes at the 2n birth/death boundaries, so most of that work is wasted.",
          },
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1993, 1999],
                [2000, 2010],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "answer", label: "return", value: "1993", sub: "earliest year with population 1" },
          ],
        },
      ],
    },
    {
      id: "sorted-events",
      name: "Sort events and sweep",
      tagline: "Turn each log into a +1 birth and a −1 death, sort them, and sweep the running population.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "events = []",
        "for birth, death in logs:",
        "    events.append((birth, +1))",
        "    events.append((death, -1))",
        "events.sort()",
        "best, best_year, cur = 0, 0, 0",
        "for year, delta in events:",
        "    cur += delta",
        "    if cur > best:",
        "        best, best_year = cur, year",
        "return best_year",
      ],
      code: `def max_population(logs):
    events = []
    for birth, death in logs:
        events.append((birth, 1))
        events.append((death, -1))
    events.sort()
    best, best_year, cur = 0, 0, 0
    for year, delta in events:
        cur += delta
        if cur > best:
            best, best_year = cur, year
    return best_year`,
      steps: [
        {
          title: "Births: one +1 event each",
          body:
            "Follow LeetCode's second example: `logs = [[1950,1961],[1960,1971],[1970,1981]]`. The population only changes at a birth or a death, so record those moments instead of testing every year.\n\nFirst the births: each log appends `(birth, +1)`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1950, 1961],
                [1960, 1971],
                [1970, 1981],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
            },
            {
              kind: "array",
              label: "events",
              values: ["1950 +1", "1960 +1", "1970 +1"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
          ],
        },
        {
          title: "Deaths: one −1 event each",
          body:
            "The same loop appends `(death, -1)` for every log: six events for three people. A death carries a negative delta because that person stops being counted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1950, 1961],
                [1960, 1971],
                [1970, 1981],
              ],
              states: { "0,1": "active", "1,1": "active", "2,1": "active" },
            },
            {
              kind: "array",
              label: "events",
              values: ["1950 +1", "1961 −1", "1960 +1", "1971 −1", "1970 +1", "1981 −1"],
              states: { 1: "active", 3: "active", 5: "active" },
            },
          ],
        },
        {
          title: "Sort the six events",
          body:
            "Sorted by year: 1950 +1, 1960 +1, 1961 −1, 1970 +1, 1971 −1, 1981 −1. At an equal year Python orders `−1` before `+1` because tuples compare their second item - which is what we want, since a person who dies in year x is not counted in x.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "events (sorted)",
              values: ["1950 +1", "1960 +1", "1961 −1", "1970 +1", "1971 −1", "1981 −1"],
              indexLabels: [1, 2, 3, 4, 5, 6],
              caption: "sweep order: the small number under each event",
            },
          ],
        },
        {
          title: "1950: cur = 0 + 1 = 1",
          body:
            "Sweep with `cur` = people currently alive. The first event is a birth, so `cur = 0 + 1 = 1`. Compare: `1 > best = 0` → `best = 1` and `best_year = 1950`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "events (sorted)",
              values: ["1950 +1", "1960 +1", "1961 −1", "1970 +1", "1971 −1", "1981 −1"],
              states: { 0: "active" },
            },
            { kind: "calc", label: "cur += delta", left: "0", op: "+", right: "1", result: "1", verdictText: "new best 1" },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "1" },
                { name: "best", value: "1", state: "found" },
                { name: "best_year", value: "1950", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1960: cur = 1 + 1 = 2",
          body:
            "Second birth: `cur = 1 + 1 = 2`. Now `2 > 1`, so the record moves to `best_year = 1960`. Two people are alive together in 1960 - row 0 and row 1 overlap.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1950, 1961],
                [1960, 1971],
                [1970, 1981],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "out",
                "2,1": "out",
              },
            },
            { kind: "calc", label: "cur += delta", left: "1", op: "+", right: "1", result: "2", verdictText: "new best 2" },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "2" },
                { name: "best", value: "2", state: "found" },
                { name: "best_year", value: "1960", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1961: 2 − 1 = 1",
          body:
            "The first person dies in 1961: `cur = 2 − 1 = 1`. Compare `1 > 2` - false, so the record stays at 1960.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "events (sorted)",
              values: ["1950 +1", "1960 +1", "1961 −1", "1970 +1", "1971 −1", "1981 −1"],
              states: { 2: "active" },
            },
            { kind: "calc", label: "cur += delta", left: "2", op: "−", right: "1", result: "1", verdictText: "1 < 2 → unchanged" },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "1" },
                { name: "best", value: "2" },
                { name: "best_year", value: "1960" },
              ],
            },
          ],
        },
        {
          title: "1970: 1 + 1 = 2, a tie",
          body:
            "The third person is born in 1970 while the second is still alive: `cur = 1 + 1 = 2`. But `2 > 2` is false - the tie keeps the earlier year 1960.\n\nThis is the same strict-`>` rule as in the brute force, now applied at event speed.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1950, 1961],
                [1960, 1971],
                [1970, 1981],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
              },
            },
            { kind: "calc", label: "cur += delta", left: "1", op: "+", right: "1", result: "2", verdictText: "tie 2 → keep 1960" },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "2" },
                { name: "best", value: "2" },
                { name: "best_year", value: "1960" },
              ],
            },
          ],
        },
        {
          title: "1971, 1981: back to zero",
          body:
            "The last two events are deaths: `2 − 1 = 1`, then `1 − 1 = 0`. Two removals from `cur = 2` leave 0, and nothing beats 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "events (sorted)",
              values: ["1950 +1", "1960 +1", "1961 −1", "1970 +1", "1971 −1", "1981 −1"],
              states: { 4: "visited", 5: "visited" },
            },
            { kind: "calc", label: "after 1971 and 1981", left: "2", op: "−", right: "2", result: "0", verdictText: "sweep complete" },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "0" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return best_year = 1960",
          body:
            "The maximum population is 2, first reached in 1960, so the answer is 1960. Sorting costs O(n log n) - much better than 101 full scans, but we still pay for the sort.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "1960", sub: "peak population 2" }],
        },
      ],
    },
    {
      id: "difference-array",
      name: "Difference array (counting)",
      tagline: "Mark +1 at each birth and −1 at each death, then prefix-sum the 101 counters.",
      time: "O(n + 101)",
      space: "O(101)",
      pseudocode: [
        "count = [0] * 101            # index = year - 1950",
        "for birth, death in logs:",
        "    count[birth - 1950] += 1",
        "    count[death - 1950] -= 1",
        "best, result = 0, 0",
        "for i in range(101):",
        "    if i > 0:",
        "        count[i] += count[i - 1]",
        "    if count[i] > best:",
        "        best, result = count[i], i",
        "return result + 1950",
      ],
      code: `def max_population(logs):
    count = [0] * 101
    for birth, death in logs:
        count[birth - 1950] += 1
        count[death - 1950] -= 1
    best, result = 0, 0
    for i in range(101):
        if i > 0:
            count[i] += count[i - 1]
        if count[i] > best:
            best, result = count[i], i
    return result + 1950`,
      steps: [
        {
          title: "One counter per year",
          body:
            "Years span 1950-2050, so 101 counters fit in a flat list, and `count[year - 1950]` is the index of a year. A birth adds at its index, a death subtracts at its index - we record only where the population changes.\n\nEvery counter starts at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "1950", value: "index 0" },
                { name: "2050", value: "index 100" },
                { name: "size", value: "101" },
              ],
            },
            { kind: "hash", label: "count changes", entries: [], emptyHint: "nothing marked yet" },
          ],
        },
        {
          title: "1993: +1 at index 43",
          body:
            "First log `[1993, 1999]`. The birth year maps to `1993 − 1950 = 43`, so `count[43] += 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1993, 1999],
                [2000, 2010],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", label: "index of 1993", left: "1993", op: "−", right: "1950", result: "43" },
            { kind: "hash", label: "count changes", entries: [{ key: "1993", value: "+1", state: "new" }] },
          ],
        },
        {
          title: "1999: −1 at index 49",
          body:
            "The death year maps to `1999 − 1950 = 49`, so `count[49] -= 1`. The two marks say: one more person from 1993 on, one fewer from 1999 on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1993, 1999],
                [2000, 2010],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
            { kind: "calc", label: "index of 1999", left: "1999", op: "−", right: "1950", result: "49" },
            {
              kind: "hash",
              label: "count changes",
              entries: [
                { key: "1993", value: "+1" },
                { key: "1999", value: "−1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2000: +1 at index 50",
          body: "Second log: birth 2000 maps to `2000 − 1950 = 50`, so `count[50] += 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1993, 1999],
                [2000, 2010],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active" },
            },
            { kind: "calc", label: "index of 2000", left: "2000", op: "−", right: "1950", result: "50" },
            {
              kind: "hash",
              label: "count changes",
              entries: [
                { key: "1993", value: "+1" },
                { key: "1999", value: "−1" },
                { key: "2000", value: "+1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2010: −1 at index 60",
          body:
            "Death 2010 maps to index 60, so `count[60] -= 1`. All marks are now in place: +1 at 43 and 50, −1 at 49 and 60.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: [
                [1993, 1999],
                [2000, 2010],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "visited", "1,1": "active" },
            },
            { kind: "calc", label: "index of 2010", left: "2010", op: "−", right: "1950", result: "60" },
            {
              kind: "hash",
              label: "count changes",
              entries: [
                { key: "1993", value: "+1" },
                { key: "1999", value: "−1" },
                { key: "2000", value: "+1" },
                { key: "2010", value: "−1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Prefix sum: carry the total",
          body:
            "Walk the list left to right and add the previous counter: `count[i] += count[i-1]`. Each position becomes the real population of that year.\n\nUp to index 42 everything is 0. At index 43: `count[43] = 1 + 0 = 1`, and `1 > best = 0` → `result = 43`, the index of 1993.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "count[] window",
              values: [0, 0, 1, 0, 0, 0, 0, 0, -1, 1, 0],
              indexLabels: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001],
              states: { 2: "found" },
              caption: "window of count[] · index = year − 1950",
            },
            {
              kind: "calc",
              label: "at index 43",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdictText: "new best 1 → result 43",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "found" },
                { name: "result", value: "43 (year 1993)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1994-1998: flat at 1",
          body:
            "Each next counter is 0, so `count[i] = 0 + 1 = 1`: the population stays 1. `1 > best = 1` is false every time, so `result` stays 43.\n\nOnly a strictly larger population may move the answer year.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "count[] window",
              values: [0, 0, 1, 1, 1, 1, 1, 1, -1, 1, 0],
              indexLabels: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001],
              states: { 2: "found", 3: "active", 4: "active", 5: "active", 6: "active", 7: "active" },
              caption: "window of count[] · index = year − 1950",
            },
            {
              kind: "calc",
              label: "at index 48",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "1 = 1 → keep 1993",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "result", value: "43 (year 1993)" },
              ],
            },
          ],
        },
        {
          title: "1999: −1 + 1 = 0",
          body:
            "At index 49 the stored mark is −1 and the running total is 1: `count[49] = −1 + 1 = 0`. The population falls to 0, so `0 > 1` fails.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "count[] window",
              values: [0, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0],
              indexLabels: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001],
              states: { 2: "found", 8: "active" },
              caption: "window of count[] · index = year − 1950",
            },
            {
              kind: "calc",
              label: "at index 49",
              left: "−1",
              op: "+",
              right: "1",
              result: "0",
              verdictText: "0 < 1 → unchanged",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "result", value: "43 (year 1993)" },
              ],
            },
          ],
        },
        {
          title: "2000: +1 again, but tie",
          body:
            "At index 50: `count[50] = 1 + 0 = 1`. The population is back to 1 - equal to the best, not greater - so `result` stays 43 (1993).\n\nThis tie is the whole problem: the later year must not win.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "count[] window",
              values: [0, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0],
              indexLabels: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001],
              states: { 2: "found", 9: "active" },
              caption: "window of count[] · index = year − 1950",
            },
            {
              kind: "calc",
              label: "at index 50",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdictText: "tie → keep 1993",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "result", value: "43 (year 1993)" },
              ],
            },
          ],
        },
        {
          title: "2010: last mark cancels out",
          body:
            "The last mark is at index 60 (year 2010): `count[60] = −1 + 1 = 0`. From there to 2050 every counter is 0, so the scan finishes with `best = 1` and `result = 43`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count changes",
              entries: [
                { key: "1993", value: "+1" },
                { key: "1999", value: "−1" },
                { key: "2000", value: "+1" },
                { key: "2010", value: "−1", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "at index 60",
              left: "−1",
              op: "+",
              right: "1",
              result: "0",
              verdictText: "0 < 1 → unchanged",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "result", value: "43 (year 1993)" },
              ],
            },
          ],
        },
        {
          title: "Return 1950 + 43 = 1993",
          body:
            "The stored index is relative to 1950, so convert back: `result + 1950 = 43 + 1950 = 1993`.\n\nOne pass over the logs touches two counters each, then one pass over 101 counters - O(n) time, and the answer falls out in order, so ties keep the earliest year.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "convert the index back",
              left: "43",
              op: "+",
              right: "1950",
              result: "1993",
              verdict: "match",
              verdictText: "the answer year",
            },
            { kind: "answer", label: "return", value: "1993", sub: "earliest year with the max population" },
          ],
        },
      ],
    },
  ],
};
