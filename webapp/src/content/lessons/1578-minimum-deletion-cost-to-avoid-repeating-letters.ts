import type { Lesson } from "../../lib/types";

export const minimumDeletionCostToAvoidRepeatingLetters: Lesson = {
  question: 1578,
  statement:
    "You may delete any characters from `s`; deleting `s[i]` costs `cost[i]`. Return the minimum total cost so that no two adjacent characters in the final string are equal.",
  example: {
    input: 's = "abaac", cost = [1,2,3,4,5]',
    output: "3",
    explanation: 'Delete the `a` at index 2 (cost 3) - the string becomes "abac" with no equal neighbours.',
  },
  tags: ["Array", "String", "Greedy"],
  approaches: [
    {
      id: "pairwise-greedy",
      name: "Pairwise greedy",
      tagline: "Fix each clash when you meet it: delete the cheaper neighbour and let the survivor keep the larger cost.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "cost = copy of cost",
        "total = 0",
        "for i from 1 to n-1:",
        "    if s[i] == s[i-1]:",
        "        total += min(cost[i], cost[i-1])",
        "        cost[i] = max(cost[i], cost[i-1])",
        "return total",
      ],
      code: `def min_cost(s, cost):
    cost = cost[:]
    total = 0
    for i in range(1, len(s)):
        if s[i] == s[i - 1]:
            total += min(cost[i], cost[i - 1])
            cost[i] = max(cost[i], cost[i - 1])
    return total`,
      steps: [
        {
          title: "Scan neighbouring pairs",
          body:
            "A clash can only happen between `s[i]` and its left neighbour `s[i-1]`, so one left-to-right pass is enough. Work on a copy of `cost` and keep a running `total`.\n\nThe array below is `s`, and under it the matching costs - index for index.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
            },
            { kind: "array", label: "cost", values: [1, 2, 3, 4, 5] },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 1: b vs a",
          body:
            "Compare `s[1] = b` with `s[0] = a`: different, so this pair is already legal. Nothing is deleted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 2: a vs b",
          body:
            "`s[2] = a` against `s[1] = b`: different again. But the next pair is `a` and `a`, so a clash is coming.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [
                { name: "i-1", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [
                { name: "i-1", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 3: a vs a - clash",
          body:
            "Now `s[3] = a` equals `s[2] = a`, so at least one of them must go. Deleting the cheaper one is never worse, and the expensive one is the better survivor against whatever comes next - so we pay `min(3, 4) = 3` and keep cost 4.\n\nAdd 3 to `total`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i-1", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "a = a", tone: "amber" }],
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i-1", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "pay the cheaper one",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
              verdictText: "total += min(3, 4)",
            },
            {
              kind: "vars",
              items: [
                { name: "min(3, 4)", value: "3", state: "active" },
                { name: "max(3, 4)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Survivor keeps cost 4",
          body:
            "Index 2 is deleted; index 3 survives and inherits `max(3, 4) = 4`. If the run continued, the survivor would keep competing with the next character using the bigger cost - exactly what a fresh `min`/`max` would do.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "kept", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "kept", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3", state: "new" },
                { name: "cost[3]", value: "4" },
              ],
            },
          ],
        },
        {
          title: "i = 4: c vs a",
          body:
            "`s[4] = c` differs from the surviving `a`, so the run is over. No more deletions are needed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 2: "out", 3: "muted", 4: "active" },
              pointers: [
                { name: "i-1", index: 3 },
                { name: "i", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              states: { 2: "out", 3: "muted", 4: "active" },
              pointers: [
                { name: "i-1", index: 3 },
                { name: "i", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The loop ends and `total = 3` is returned. Only the `a` at index 2 was deleted - every remaining adjacent pair differs.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s after deletions",
              values: ["a", "b", "a", "c"],
              chars: true,
              indexLabels: [0, 1, 3, 4],
              caption: "index 2 was deleted; the labels show the original positions",
            },
            { kind: "answer", label: "return", value: "3", sub: "delete index 2 for cost 3" },
          ],
        },
      ],
    },
    {
      id: "group-runs",
      name: "Group runs",
      tagline: "Split s into runs of equal letters: in each run keep the priciest character and pay sum − max.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "start = 0",
        "for end from 1 to n:",
        "    if end == n or s[end] != s[start]:",
        "        group = cost[start:end]",
        "        total += sum(group) - max(group)",
        "        start = end",
        "return total",
      ],
      code: `def min_cost(s, cost):
    total = 0
    start = 0
    for end in range(1, len(s) + 1):
        if end == len(s) or s[end] != s[start]:
            group = cost[start:end]
            total += sum(group) - max(group)
            start = end
    return total`,
      steps: [
        {
          title: "Think in runs",
          body:
            "Inside a maximal run of equal letters, only **one** character may survive - any two neighbours in the run are equal. The cheapest plan is to keep the most expensive one and delete everything else, so a run costs `sum(run) − max(run)`.\n\nSlide a window over `s` and close it whenever the letter changes (or the string ends).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "active" },
              caption: "runs: a | b | aa | c",
            },
            { kind: "array", label: "cost", values: [1, 2, 3, 4, 5] },
            { kind: "vars", items: [{ name: "total", value: "0" }, { name: "start", value: "0" }] },
          ],
        },
        {
          title: "end = 1 closes run “a”",
          body:
            "`s[1] = b` differs from `s[0] = a`, so the first run is just `[0]`. Its group is `cost[0:1] = [1]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "group", value: "[1]" }] },
          ],
        },
        {
          title: "Pay 1 − 1 = 0",
          body:
            "A single-character run has nothing to delete: `sum([1]) − max([1]) = 0`. Move `start` to 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "run “a”",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdictText: "sum − max",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }, { name: "start", value: "1", state: "active" }] },
          ],
        },
        {
          title: "end = 2 closes run “b”",
          body:
            "`s[2] = a` differs from `s[1] = b`: the run `[1]` ends with group `[2]`, so it also pays `2 − 2 = 0`. `start` becomes 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "muted", 1: "active", 2: "compare" },
              window: { from: 1, to: 1 },
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              window: { from: 1, to: 1 },
            },
            {
              kind: "calc",
              label: "run “b”",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdictText: "sum − max",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }, { name: "start", value: "2" }] },
          ],
        },
        {
          title: "end = 3: a == a - keep going",
          body:
            "`s[3]` equals `s[2]`, so the window does not close. This is how a run grows before it is paid for.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              window: { from: 2, to: 3 },
            },
            { kind: "vars", items: [{ name: "s[3] == s[2]", value: "true" }] },
          ],
        },
        {
          title: "end = 4 closes run “aa”",
          body:
            "`s[4] = c` differs from `s[2] = a`: the run `[3, 4]` ends. Its group is `[3, 4]`, so we pay `sum − max = 7 − 4 = 3` and `total` becomes 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active", 4: "compare" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              states: { 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "calc",
              label: "run “aa”",
              left: "7",
              op: "−",
              right: "4",
              result: "3",
              verdict: "match",
              verdictText: "keep the 4, delete the 3",
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "new" }, { name: "start", value: "4" }] },
          ],
        },
        {
          title: "end = 5 == n closes run “c”",
          body:
            "The sentinel `end == len(s)` closes the last run `[5]`: it pays `5 − 5 = 0`. Every run has now paid exactly what it owes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
              window: { from: 4, to: 4 },
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              window: { from: 4, to: 4 },
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "All runs paid: 0 + 0 + 3 + 0 = 3. The per-run formula is exact because within a run we must delete all but one character, and keeping the priciest is always at least as good.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "payment per run",
              entries: [
                { key: "a", value: "1 − 1 = 0", state: "muted" },
                { key: "b", value: "2 − 2 = 0", state: "muted" },
                { key: "aa", value: "7 − 4 = 3", state: "found" },
                { key: "c", value: "5 − 5 = 0", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "running-max",
      name: "One-pass running max",
      tagline: "The same per-run payment, computed online with two counters and no slices.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "run_sum = run_max = 0",
        "for i from 0 to n-1:",
        "    if i > 0 and s[i] != s[i-1]:",
        "        total += run_sum - run_max",
        "        run_sum = run_max = 0",
        "    run_sum += cost[i]",
        "    run_max = max(run_max, cost[i])",
        "total += run_sum - run_max",
        "return total",
      ],
      code: `def min_cost(s, cost):
    total = 0
    run_sum = run_max = 0
    for i in range(len(s)):
        if i and s[i] != s[i - 1]:
            total += run_sum - run_max
            run_sum = run_max = 0
        run_sum += cost[i]
        run_max = max(run_max, cost[i])
    total += run_sum - run_max
    return total`,
      steps: [
        {
          title: "Keep a live ledger",
          body:
            "Instead of slicing runs, carry the current run in two numbers: `run_sum` (all its costs) and `run_max` (its biggest cost). When the letter changes, settle the run with `run_sum − run_max` and reset both.\n\nAfter the loop, settle the final run.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
            },
            { kind: "array", label: "cost", values: [1, 2, 3, 4, 5] },
            {
              kind: "vars",
              items: [
                { name: "run_sum", value: "0" },
                { name: "run_max", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 opens run “a”",
          body:
            "`i` is 0, so the boundary check is skipped (`i` is falsy). Add the first cost: `run_sum = 1`, `run_max = max(0, 1) = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "run_sum", value: "1", state: "new" },
                { name: "run_max", value: "1", state: "new" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: settle “a”, pay 0",
          body:
            "`s[1] = b` differs from `s[0] = a`: settle the run before starting a new one. `total += 1 − 1 = 0`, then reset `run_sum = run_max = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "settle run “a”",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdictText: "total += 0",
            },
            {
              kind: "vars",
              items: [
                { name: "run_sum", value: "0 (reset)" },
                { name: "run_max", value: "0 (reset)" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1 opens run “b”",
          body:
            "Now the usual updates run for `b`: `run_sum = 0 + 2 = 2`, `run_max = max(0, 2) = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "run_sum", value: "2", state: "new" },
                { name: "run_max", value: "2", state: "new" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: settle “b”, open “a”",
          body:
            "`a` differs from `b`: settle `2 − 2 = 0`, reset, then add `a`'s cost. `run_sum = 3`, `run_max = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "settle run “b”",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdictText: "total += 0",
            },
            {
              kind: "vars",
              items: [
                { name: "run_sum", value: "3" },
                { name: "run_max", value: "3" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 3: a == a, extend",
          body:
            "No boundary this time. The run grows: `run_sum = 3 + 4 = 7` and `run_max = max(3, 4) = 4`. These two numbers already know everything about the run `aa`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "cost",
              values: [1, 2, 3, 4, 5],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "run_sum", value: "7", state: "new" },
                { name: "run_max", value: "max(3, 4) = 4", state: "new" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 4: settle “aa”, pay 3",
          body:
            "`c` differs from `a`: settle with `7 − 4 = 3`, so `total = 3`. Reset the ledger and open run `c` with `run_sum = 5`, `run_max = 5`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "a", "c"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              label: "settle run “aa”",
              left: "7",
              op: "−",
              right: "4",
              result: "3",
              verdict: "match",
              verdictText: "total = 0 + 3",
            },
            {
              kind: "vars",
              items: [
                { name: "run_sum", value: "5 (new run c)" },
                { name: "run_max", value: "5" },
                { name: "total", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Settle the last run → return 3",
          body:
            "After the loop, the final run `c` is settled: `5 − 5 = 0`. `total` stays 3 and is returned - same answer, one pass, constant extra space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "settle run “c”",
              left: "5",
              op: "−",
              right: "5",
              result: "0",
              verdictText: "total stays 3",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
