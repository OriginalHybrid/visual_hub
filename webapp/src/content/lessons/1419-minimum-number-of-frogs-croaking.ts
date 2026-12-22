import type { Lesson } from "../../lib/types";

export const minimumNumberOfFrogsCroaking: Lesson = {
  question: 1419,
  statement:
    "You are given `croakOfFrogs`, a string mixing the croaks of several frogs. Every frog says the letters `c`, `r`, `o`, `a`, `k` in that order, and several frogs may croak at the same time. Return the minimum number of frogs that could have produced the string, or `-1` if it is not a valid mix of complete croaks.",
  example: {
    input: 'croakOfFrogs = "crcoakroak"',
    output: "2",
    explanation:
      "The letters split into two interleaved croaks: c r o a k at indices 0,1,3,4,5 and c r o a k at indices 2,6,7,8,9. At index 2 the first frog still waits for 'o', so a second frog must have started.",
  },
  tags: ["String", "Counting"],
  approaches: [
    {
      id: "frog-pool",
      name: "Simulate every frog",
      tagline: "One slot per live frog: feed the current letter to the frog that needs it, or spawn a frog on 'c'.",
      time: "O(n · f)",
      space: "O(f)",
      pseudocode: [
        "frogs = []                    # the next letter each frog needs",
        "peak = 0",
        "for ch in croakOfFrogs:",
        "    if ch is in frogs:",
        "        advance that frog one letter (drop it after 'k')",
        "    elif ch == 'c':",
        "        frogs.append('r')     # nobody was waiting: new frog",
        "    else:",
        "        return -1             # no frog can say this letter",
        "    peak = max(peak, len(frogs))",
        "return peak if frogs is empty else -1",
      ],
      code: `def min_number_of_frogs(croak_of_frogs):
    frogs = []                     # next letter each frog needs
    peak = 0
    for ch in croak_of_frogs:
        if ch in frogs:
            i = frogs.index(ch)
            if ch == 'k':
                frogs.pop(i)       # this frog finished
            else:
                frogs[i] = "croak"["croak".index(ch) + 1]
        elif ch == 'c':
            frogs.append('r')      # nobody was waiting: new frog
        else:
            return -1              # no frog can say this letter
        peak = max(peak, len(frogs))
    return peak if not frogs else -1`,
      steps: [
        {
          title: "No frogs yet",
          body:
            "Read `croakOfFrogs` left to right. `frogs` holds, for every live frog, the next letter it must say - at the start the pool is empty and `peak = 0`.\n\nThe example string has 10 letters: two croaks are interleaved inside it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
            },
            { kind: "hash", label: "frogs", entries: [], emptyHint: "no frogs yet" },
            { kind: "vars", items: [{ name: "peak", value: "0" }] },
          ],
        },
        {
          title: "Index 0: 'c' starts frog A",
          body:
            "No frog is waiting to say `'c'` - a frog only ever waits for r, o, a or k - so this letter must come from a brand-new frog. Spawn frog A; it has said `c`, so it now needs `'r'`.\n\nThe pool holds 1 frog, so `peak = 1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "hash", label: "frogs", entries: [{ key: "frog A", value: "needs 'r'", state: "new" }] },
            { kind: "vars", items: [{ name: "peak", value: "1" }] },
          ],
        },
        {
          title: "Index 1: 'r' advances frog A",
          body:
            "`'r'` is in the pool (frog A needs it), so A is the frog that said it. A moves one letter forward and now needs `'o'`.\n\nNothing new is spawned - reusing an existing frog is always better than adding one.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "hash", label: "frogs", entries: [{ key: "frog A", value: "needs 'o'", state: "active" }] },
          ],
        },
        {
          title: "Index 2: a second 'c' spawns frog B",
          body:
            "Again nobody waits for `'c'`, so a new frog B starts and needs `'r'`. Now A waits for `'o'` while B waits for `'r'` - the two croaks overlap.\n\nThe pool holds 2 frogs, so `peak` rises to 2.",
          pseudoLine: 7,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the pool size is the answer",
            text: "Every live frog is a croak that has started but not finished, so the largest pool ever seen is exactly the minimum number of frogs needed.",
          },
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "hash",
              label: "frogs",
              entries: [
                { key: "frog A", value: "needs 'o'" },
                { key: "frog B", value: "needs 'r'", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "peak", value: "2" }, { name: "pool", value: "2" }] },
          ],
        },
        {
          title: "Index 3: 'o' advances A",
          body:
            "`'o'` belongs to frog A (B still needs `'r'`), so A moves on and now needs `'a'`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "ch", index: 3 }],
            },
            {
              kind: "hash",
              label: "frogs",
              entries: [
                { key: "frog A", value: "needs 'a'", state: "active" },
                { key: "frog B", value: "needs 'r'" },
              ],
            },
          ],
        },
        {
          title: "Index 4: 'a' advances A",
          body:
            "Same story: A is the only frog waiting for `'a'`, so it takes the letter and now needs the final `'k'`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "ch", index: 4 }],
            },
            {
              kind: "hash",
              label: "frogs",
              entries: [
                { key: "frog A", value: "needs 'k'", state: "active" },
                { key: "frog B", value: "needs 'r'" },
              ],
            },
          ],
        },
        {
          title: "Index 5: A finishes",
          body:
            "A says `'k'` - its croak is complete, so it leaves the pool instead of waiting for another letter. Only B remains.\n\nA frog can start a new croak later; for now the pool shrinks to 1 frog.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
              pointers: [{ name: "ch", index: 5 }],
            },
            { kind: "hash", label: "frogs", entries: [{ key: "frog B", value: "needs 'r'" }] },
            { kind: "vars", items: [{ name: "peak", value: "2" }, { name: "pool", value: "1" }] },
          ],
        },
        {
          title: "Index 6: 'r' advances B",
          body:
            "B finally gets its `'r'` and moves on to `'o'`. The remaining letters `o`, `a`, `k` will complete B's croak.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "ch", index: 6 }],
            },
            { kind: "hash", label: "frogs", entries: [{ key: "frog B", value: "needs 'o'", state: "active" }] },
          ],
        },
        {
          title: "Pool empty → 2 frogs",
          body:
            "B says `o`, `a`, `k` and leaves too. At the end `frogs` is empty, so every croak is complete and the minimum number of frogs is the peak pool size: 2.\n\nIf a letter had no frog able to say it, or a frog were still unfinished, the answer would be -1.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "found" },
            },
            { kind: "hash", label: "frogs", entries: [], emptyHint: "every frog finished" },
            { kind: "vars", items: [{ name: "peak", value: "2" }] },
            { kind: "answer", label: "return", value: "2", sub: "the peak number of live frogs" },
          ],
        },
      ],
    },
    {
      id: "waiting-counters",
      name: "Waiting-room counters",
      tagline: "Five counters track how many frogs wait to say each letter - a new 'c' reuses a finished frog before spawning one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "waiting = [0, 0, 0, 0, 0]      # frogs ready to say c, r, o, a, k",
        "frogs = 0                     # frogs spawned",
        "for ch in croakOfFrogs:",
        "    i = index of ch in \"croak\"",
        "    if i > 0 and waiting[i-1] > 0:",
        "        waiting[i-1] -= 1      # a frog advances",
        "    elif i == 0 and waiting[4] > 0:",
        "        waiting[4] -= 1        # recycle a finished frog",
        "    elif i == 0:",
        "        frogs += 1             # spawn a new frog",
        "    else:",
        "        return -1              # out of order",
        "    waiting[i] += 1",
        "return frogs if waiting[4] == frogs else -1",
      ],
      code: `def min_number_of_frogs(croak_of_frogs):
    order = "croak"
    waiting = [0] * 5          # frogs ready to say c, r, o, a, k
    frogs = 0                  # frogs spawned so far
    for ch in croak_of_frogs:
        i = order.index(ch)
        if i > 0 and waiting[i - 1] > 0:
            waiting[i - 1] -= 1     # one frog advances
        elif i == 0 and waiting[4] > 0:
            waiting[4] -= 1        # recycle a finished frog
        elif i == 0:
            frogs += 1             # nobody is free: spawn
        else:
            return -1              # out of order
        waiting[i] += 1
    return frogs if waiting[4] == frogs else -1`,
      steps: [
        {
          title: "Five waiting rooms",
          body:
            "Instead of naming frogs, count them. `waiting[i]` = how many frogs are ready to say the i-th letter of `croak`, and `frogs` = how many have been spawned.\n\nEverything starts at zero: no frog is waiting anywhere.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "waiting (frogs ready to say each letter)",
              entries: [
                { key: "'c'", value: "0" },
                { key: "'r'", value: "0" },
                { key: "'o'", value: "0" },
                { key: "'a'", value: "0" },
                { key: "'k'", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "frogs", value: "0" }] },
          ],
        },
        {
          title: "Index 0: 'c' spawns frog 1",
          body:
            "`'c'` is the first letter, and no finished frog is available (`waiting['k'] = 0`), so a new frog must start: `frogs = 1`. It joins the queue waiting for `'r'`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "hash",
              label: "waiting",
              entries: [
                { key: "'c'", value: "1", state: "new" },
                { key: "'r'", value: "0" },
                { key: "'o'", value: "0" },
                { key: "'a'", value: "0" },
                { key: "'k'", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "frogs", value: "1" }] },
          ],
        },
        {
          title: "Index 1: 'r' advances a frog",
          body:
            "`'r'` finds a frog waiting at `'c'` (`waiting['c'] = 1`): one frog leaves that room and enters the `'r'` room. So `'c'` drops to 0 and `'r'` rises to 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "hash",
              label: "waiting",
              entries: [
                { key: "'c'", value: "0", state: "muted" },
                { key: "'r'", value: "1", state: "new" },
                { key: "'o'", value: "0" },
                { key: "'a'", value: "0" },
                { key: "'k'", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Index 2: second 'c' spawns frog 2",
          body:
            "No frog has finished a croak yet (`waiting['k'] = 0`), so this `'c'` cannot be recycled - a second frog starts: `frogs = 2`.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "The recycling branch",
            text: "In `croakcroak` the second 'c' arrives when waiting['k'] = 1: that finished frog is recycled instead of spawning a new one, which is why the answer is 1, not 2.",
          },
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "hash",
              label: "waiting",
              entries: [
                { key: "'c'", value: "1", state: "new" },
                { key: "'r'", value: "1" },
                { key: "'o'", value: "0" },
                { key: "'a'", value: "0" },
                { key: "'k'", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "frogs", value: "2" }] },
          ],
        },
        {
          title: "Indices 3-5: o, a, k chain through",
          body:
            "Each letter moves one frog from the previous room: `'o'` takes the `'r'` waiter, `'a'` takes the `'o'` waiter, `'k'` takes the `'a'` waiter. After `'k'` one frog sits in the `'k'` room, finished.\n\n`waiting` is now `c:1, r:0, o:0, a:0, k:1` - frog 1 completed, frog 2 still waits at `'c'`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
              window: { from: 3, to: 5 },
              pointers: [{ name: "ch", index: 5 }],
            },
            {
              kind: "hash",
              label: "waiting",
              entries: [
                { key: "'c'", value: "1" },
                { key: "'r'", value: "0" },
                { key: "'o'", value: "0" },
                { key: "'a'", value: "0" },
                { key: "'k'", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Index 6: 'r' advances frog 2",
          body:
            "`waiting['c'] = 1` (frog 2), so `'r'` moves it along: `'c'` becomes 0 and `'r'` becomes 1. The finished frog in `'k'` is untouched.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "ch", index: 6 }],
            },
            {
              kind: "hash",
              label: "waiting",
              entries: [
                { key: "'c'", value: "0", state: "muted" },
                { key: "'r'", value: "1", state: "new" },
                { key: "'o'", value: "0" },
                { key: "'a'", value: "0" },
                { key: "'k'", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Indices 7-9: the last croak closes",
          body:
            "`'o'`, `'a'` and `'k'` march frog 2 through the remaining rooms. At the end `waiting` is `c:0, r:0, o:0, a:0, k:2` - both croaks are complete.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "found" },
              pointers: [{ name: "ch", index: 9 }],
            },
            {
              kind: "hash",
              label: "waiting",
              entries: [
                { key: "'c'", value: "0" },
                { key: "'r'", value: "0" },
                { key: "'o'", value: "0" },
                { key: "'a'", value: "0" },
                { key: "'k'", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All croaks closed → 2",
          body:
            "Every frog that was spawned has finished: `waiting['k'] = 2 = frogs`. Return `frogs = 2`.\n\nHad the counts disagreed - a frog still mid-croak - the final line would return -1 instead.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "waiting",
              entries: [
                { key: "'c'", value: "0" },
                { key: "'r'", value: "0" },
                { key: "'o'", value: "0" },
                { key: "'a'", value: "0" },
                { key: "'k'", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "frogs", value: "2" }] },
            { kind: "calc", left: "frogs", op: "=", right: "waiting['k']", result: "2 = 2", verdict: "match", verdictText: "every spawned frog finished" },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "overlap-count",
      name: "Count overlapping croaks",
      tagline: "A frog is busy from its 'c' to its 'k', so the answer is simply the largest number of croaks open at once.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "counts = [0, 0, 0, 0, 0]",
        "active = peak = 0",
        "for ch in croakOfFrogs:",
        "    i = index of ch in \"croak\"",
        "    counts[i] += 1",
        "    if i > 0 and counts[i] > counts[i-1]:",
        "        return -1              # letter out of order",
        "    if i == 0:",
        "        active += 1            # a frog starts",
        "        peak = max(peak, active)",
        "    elif i == 4:",
        "        active -= 1            # a frog finishes",
        "return peak if counts[0] == counts[4] else -1",
      ],
      code: `def min_number_of_frogs(croak_of_frogs):
    order = "croak"
    counts = [0] * 5        # letters seen so far
    active = peak = 0
    for ch in croak_of_frogs:
        i = order.index(ch)
        counts[i] += 1
        if i > 0 and counts[i] > counts[i - 1]:
            return -1       # out of order, e.g. 'r' before 'c'
        if i == 0:
            active += 1
            peak = max(peak, active)
        elif i == 4:
            active -= 1
    return peak if counts[0] == counts[4] else -1`,
      steps: [
        {
          title: "Count letters, not frogs",
          body:
            "`counts[i]` is how many times the i-th letter of `croak` has appeared. A string is a valid mix exactly when, at every prefix, `counts['c'] ≥ counts['r'] ≥ counts['o'] ≥ counts['a'] ≥ counts['k']` - no letter may run ahead of its predecessor.\n\n`active` = croaks currently open = `counts['c'] - counts['k']`, and `peak` remembers its largest value.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "'c'", value: "0" },
                { key: "'r'", value: "0" },
                { key: "'o'", value: "0" },
                { key: "'a'", value: "0" },
                { key: "'k'", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "active", value: "0" }, { name: "peak", value: "0" }] },
          ],
        },
        {
          title: "Index 0: 'c' opens a croak",
          body:
            "`counts['c']` becomes 1. A `'c'` starts a frog, so `active` goes to 1 and `peak` follows: at least 1 frog is needed.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "'c'", value: "1", state: "new" },
                { key: "'r'", value: "0" },
                { key: "'o'", value: "0" },
                { key: "'a'", value: "0" },
                { key: "'k'", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "active", value: "1" }, { name: "peak", value: "1" }] },
          ],
        },
        {
          title: "Index 1: 'r' stays in order",
          body:
            "`counts['r']` becomes 1. Check the order: `counts['r'] = 1 ≤ counts['c'] = 1` - one `'r'` has a `'c'` to belong to. Valid so far.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "'c'", value: "1" },
                { key: "'r'", value: "1", state: "new" },
                { key: "'o'", value: "0" },
                { key: "'a'", value: "0" },
                { key: "'k'", value: "0" },
              ],
            },
            { kind: "calc", left: "counts['r'] = 1", op: "≤", right: "counts['c'] = 1", result: "True" },
          ],
        },
        {
          title: "Index 2: second 'c' → active 2",
          body:
            "`counts['c']` becomes 2 and `active` becomes 2 - two croaks are now open at the same time, so `peak` rises to 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "'c'", value: "2", state: "new" },
                { key: "'r'", value: "1" },
                { key: "'o'", value: "0" },
                { key: "'a'", value: "0" },
                { key: "'k'", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "active", value: "2" }, { name: "peak", value: "2" }] },
          ],
        },
        {
          title: "Indices 3-4: 'o' and 'a' fill in",
          body:
            "`counts['o']` becomes 1 and `counts['a']` becomes 1. Each check passes because each letter equals its predecessor: `1 ≤ 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "ch", index: 4 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "'c'", value: "2" },
                { key: "'r'", value: "1" },
                { key: "'o'", value: "1" },
                { key: "'a'", value: "1", state: "new" },
                { key: "'k'", value: "0" },
              ],
            },
            { kind: "calc", left: "counts['a'] = 1", op: "≤", right: "counts['o'] = 1", result: "True" },
          ],
        },
        {
          title: "Index 5: 'k' closes one croak",
          body:
            "`counts['k']` becomes 1 and a croak finishes: `active` drops back to 1. The first frog's `c ... k` is complete.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
              pointers: [{ name: "ch", index: 5 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "'c'", value: "2" },
                { key: "'r'", value: "1" },
                { key: "'o'", value: "1" },
                { key: "'a'", value: "1" },
                { key: "'k'", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "active", value: "1" }, { name: "peak", value: "2" }] },
          ],
        },
        {
          title: "Indices 6-8: the second croak grows",
          body:
            "`r`, `o`, `a` each add one: counts become `r:2, o:2, a:2`. Every letter still equals its predecessor, so the order stays valid.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "croakOfFrogs",
              chars: true,
              values: ["c", "r", "c", "o", "a", "k", "r", "o", "a", "k"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "active" },
              pointers: [{ name: "ch", index: 8 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "'c'", value: "2" },
                { key: "'r'", value: "2" },
                { key: "'o'", value: "2" },
                { key: "'a'", value: "2", state: "new" },
                { key: "'k'", value: "1" },
              ],
            },
            { kind: "calc", left: "counts['o'] = 2", op: "≤", right: "counts['r'] = 2", result: "True" },
          ],
        },
        {
          title: "Last 'k' → all counts equal → 2",
          body:
            "The final `'k'` makes `counts['k'] = 2` and `active = 0`. All five counts are 2, so every croak closed: return `peak = 2`.\n\nOn an invalid string the prefix check fires instead - in `croakcrook`, `counts['o']` reaches 3 while `counts['r']` is 2, so the answer is -1.",
          pseudoLine: 13,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why the peak is the minimum",
            text: "Between a 'c' and its 'k' a frog is occupied. If p croaks overlap at some point, at least p frogs are needed - and p frogs are enough when the word order is valid.",
          },
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "'c'", value: "2" },
                { key: "'r'", value: "2" },
                { key: "'o'", value: "2" },
                { key: "'a'", value: "2" },
                { key: "'k'", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "active", value: "0" }, { name: "peak", value: "2" }] },
            { kind: "calc", left: "counts['c']", op: "=", right: "counts['k']", result: "2 = 2", verdict: "match", verdictText: "all croaks closed → return peak" },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
