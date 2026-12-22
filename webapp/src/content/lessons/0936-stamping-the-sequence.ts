import type { Lesson } from "../../lib/types";

export const stampingTheSequence: Lesson = {
  question: 936,
  statement:
    "You are given two strings `stamp` and `target`. Initially `s` is a string of `target.length` characters, all `'?'`. One stamp operation picks a position `pos` and sets `s[pos + j] = stamp[j]` for every `j`. You may stamp at most `10 * target.length` times. Return the positions you stamped at, in order, so that `s` finally equals `target`, or `[]` if it is impossible.",
  example: {
    input: 'stamp = "abc", target = "ababc"',
    output: "[0,2]",
    explanation:
      'Stamp at 0: "abc??". Stamp at 2: "ab" + "abc" = "ababc".',
  },
  tags: ["String", "Stack", "Greedy", "Queue", "Simulation"],
  approaches: [
    {
      id: "naive-reverse",
      name: "Naive reverse scan",
      tagline: "Work backwards: rescan every window and undo any stamp that fits the wildcards.",
      time: "O(n² · m)",
      space: "O(n)",
      pseudocode: [
        "t = list(target)                     # '?' = position already undone",
        "order = []",
        "while some position of t is not '?':",
        "    progress = False",
        "    for each window i in 0..n-m:",
        "        skip if window i was used or is fully '?'",
        "        if every fixed t[i+j] equals stamp[j]:",
        "            record i, set the whole window to '?'",
        "            progress = True",
        "    if not progress: return []       # nothing stampable → impossible",
        "return reversed(order)               # first stamp is the last undone",
      ],
      code: `def moves_to_stamp(stamp, target):
    t, m, n = list(target), len(stamp), len(target)
    used, order, left = [False] * (n - m + 1), [], n
    while left:
        progress = False
        for i in range(n - m + 1):
            if used[i] or t[i:i + m] == ['?'] * m:
                continue
            if any(t[i + j] != '?' and t[i + j] != stamp[j] for j in range(m)):
                continue
            used[i] = True
            order.append(i)
            progress = True
            for j in range(m):
                if t[i + j] != '?':
                    t[i + j] = '?'
                    left -= 1
        if not progress:
            return []
    return order[::-1]`,
      steps: [
        {
          title: "Undo the stamps, last to first",
          body:
            "Stamping forward is messy: a later stamp overwrites an earlier one, so many sequences reach the same target. Go backwards instead. The **last** stamp applied is never overwritten, so every character it wrote must still equal `target` there.\n\nStart from `target` itself and mark undone positions with `?`. A window can be undone when every non-`?` character equals the stamp - `?` is a wildcard. Recorded positions are reversed at the end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
            },
            {
              kind: "array",
              label: "stamp",
              chars: true,
              values: ["a", "b", "c"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "m", value: "3" },
                { name: "windows", value: "0, 1, 2" },
              ],
            },
          ],
        },
        {
          title: "Window 0: aba vs abc - mismatch at 2",
          body:
            "Compare the stamp with `target[0..2] = aba` offset by offset: `a = a` and `b = b`, but `a ≠ c` at offset 2. At least one fixed character disagrees, so this window is not stampable yet.\n\nThe mismatch is remembered: position 2 is the only thing blocking it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "compare" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "window 0 vs stamp",
              entries: [
                { key: "j=0", value: "a = a → match", state: "found" },
                { key: "j=1", value: "b = b → match", state: "found" },
                { key: "j=2", value: "a ≠ c → blocks", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "matched", value: "2/3" }, { name: "verdict", value: "not stampable", state: "muted" }] },
          ],
        },
        {
          title: "Window 1: bab vs abc - nothing matches",
          body:
            "Shift one to the right: `target[1..3] = bab` against `abc`. Every offset disagrees - `b ≠ a`, `a ≠ b`, `b ≠ c`.\n\nNo character can be undone here, so the window stays pending.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 1: "compare", 2: "compare", 3: "compare" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "window 1 vs stamp",
              entries: [
                { key: "j=0", value: "b ≠ a → blocks", state: "active" },
                { key: "j=1", value: "a ≠ b → blocks", state: "active" },
                { key: "j=2", value: "b ≠ c → blocks", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "matched", value: "0/3" }, { name: "verdict", value: "not stampable", state: "muted" }] },
          ],
        },
        {
          title: "Window 2: abc vs abc - all match",
          body:
            "`target[2..4] = abc` is exactly the stamp: 3 of 3 offsets agree. This window can be undone - in forward order it is the last stamp.\n\nThe computation is done; the next step acts on it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 2: "found", 3: "found", 4: "found" },
              window: { from: 2, to: 4 },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "window 2 vs stamp",
              entries: [
                { key: "j=0", value: "a = a → match", state: "found" },
                { key: "j=1", value: "b = b → match", state: "found" },
                { key: "j=2", value: "c = c → match", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "matched", value: "3/3", state: "found" }, { name: "verdict", value: "stampable", state: "found" }] },
          ],
        },
        {
          title: "Record 2 and blur the window",
          body:
            "Append 2 to `order`, mark the window used, and set `t[2..4] = ?`. Those positions are free now: any earlier stamp may write anything there.\n\n`t = ab???`, so two positions are still uncovered.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "b", "?", "?", "?"],
              states: { 0: "active", 1: "active", 2: "visited", 3: "visited", 4: "visited" },
              window: { from: 2, to: 4 },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "order", value: "[2]", state: "new" }, { name: "left", value: "2" }] },
          ],
        },
        {
          title: "Rescan window 0: ab? vs abc - fits",
          body:
            "The while loop starts a fresh scan. Window 0 is now `ab?`: `a = a`, `b = b`, and `?` matches `c` because it is a wildcard.\n\nNo mismatch remains - a window that failed in the first round is stampable in the second. That is exactly why `?` exists.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "b", "?", "?", "?"],
              states: { 0: "found", 1: "found", 2: "visited" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "window 0 vs stamp",
              entries: [
                { key: "j=0", value: "a = a → match", state: "found" },
                { key: "j=1", value: "b = b → match", state: "found" },
                { key: "j=2", value: "? = c → wildcard", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "matched", value: "2 + wildcard", state: "found" }, { name: "verdict", value: "stampable", state: "found" }] },
          ],
        },
        {
          title: "Record 0 - everything is covered",
          body:
            "Append 0 to `order` and blur the window: `t = ?????` and `left` drops to 0. The current scan finishes the round and the while loop has no reason to start another.\n\nWhy is the reversed order correct? Each undone window was valid against everything not yet undone, so applying the stamps in reverse rebuilds the target exactly.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["?", "?", "?", "?", "?"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "order", value: "[2, 0]", state: "new" }, { name: "left", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Window 1 is skipped: already all ?",
          body:
            "The same round also reaches window 1 - but it is entirely `?` already, so stamping it would change nothing. The guard `t[i:i+m] == ['?'] * m` skips it.\n\nWithout that guard the window would be recorded as a useless stamp and could even keep the loop alive forever.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["?", "?", "?", "?", "?"],
              states: { 1: "muted", 2: "muted", 3: "muted" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "window 1", value: "all '?' → skip", state: "muted" }] },
          ],
        },
        {
          title: "Return reversed(order) = [0, 2]",
          body:
            "The undo order was `[2, 0]` (last stamp first), so the forward order is `[0, 2]`: stamp at 0 gives `abc??`, then stamp at 2 completes `ababc`.\n\nWorst case each round undoes a single window, and each round rescans O(n) windows of length m - that is O(n²·m), the price of redoing comparisons the queue approach shares.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[0, 2]", sub: "O(n² · m) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "queue-of-positions",
      name: "Queue of matched positions",
      tagline: "Track per window which positions are still wrong; when one clears, finish that window and wake its neighbours.",
      time: "O(n · m)",
      space: "O(n · m)",
      pseudocode: [
        "todo[i] = offsets where stamp and target disagree at window i",
        "done[p] = False, left = n            # positions not stamped over yet",
        "order = [], q = empty queue",
        "for each window i with todo[i] empty:  # seed",
        "    order.append(i); mark i's positions done and push them",
        "while q and left:",
        "    p = q.popleft()",
        "    for each window i containing p:",
        "        if p in todo[i]:",
        "            todo[i].remove(p)",
        "            if todo[i] is empty:",
        "                order.append(i)",
        "                mark i's positions done and push them",
        "return reversed(order) if left == 0 else []",
      ],
      code: `from collections import deque

def moves_to_stamp(stamp, target):
    m, n = len(stamp), len(target)
    todo = []
    for i in range(n - m + 1):
        todo.append({i + j for j in range(m) if stamp[j] != target[i + j]})
    done, left, order, q = [False] * n, n, [], deque()
    for i in range(n - m + 1):
        if not todo[i]:
            order.append(i)
            for p in range(i, i + m):
                if not done[p]:
                    done[p] = True; left -= 1; q.append(p)
    while q and left:
        p = q.popleft()
        for i in range(max(0, p - m + 1), min(n - m, p) + 1):
            if p in todo[i]:
                todo[i].discard(p)
                if not todo[i]:
                    order.append(i)
                    for p2 in range(i, i + m):
                        if not done[p2]:
                            done[p2] = True; left -= 1; q.append(p2)
    return order[::-1] if left == 0 else []`,
      steps: [
        {
          title: "Same backwards idea, better bookkeeping",
          body:
            "The naive version rescans everything after each undo. Instead, keep one set `todo[i]` per window: the absolute positions where `stamp` and `target` disagree. A window is stampable exactly when its set is empty.\n\nWhen a position becomes `?`, it is removed from every window that still lists it - a window whose set empties is finished immediately. A queue carries the freshly freed positions, so each one is processed once.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
            },
            {
              kind: "array",
              label: "stamp",
              chars: true,
              values: ["a", "b", "c"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "m", value: "3" },
                { name: "windows", value: "0, 1, 2" },
              ],
            },
          ],
        },
        {
          title: "Window 0: todo = {2}",
          body:
            "Compare `abc` with `target[0..2] = aba`. Offsets 0 and 1 agree; offset 2 holds `a` where the stamp wants `c`. The absolute position is `i + j = 0 + 2 = 2`, so `todo[0] = {2}`.\n\nThe set is the window's memory of what still blocks it.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "compare" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "window 0 vs stamp",
              entries: [
                { key: "j=0", value: "a = a → match", state: "found" },
                { key: "j=1", value: "b = b → match", state: "found" },
                { key: "j=2", value: "c ≠ a → todo 0+2", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "todo[0]", value: "{2}", state: "active" }] },
          ],
        },
        {
          title: "Window 1: todo = {1, 2, 3}",
          body:
            "`abc` against `target[1..3] = bab`: every offset disagrees, so `todo[1] = {1, 2, 3}` - all three absolute positions.\n\nStoring positions (not offsets) is the key: when position `p` becomes `?`, the same `p` can be removed from every window that contains it.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 1: "compare", 2: "compare", 3: "compare" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "window 1 vs stamp",
              entries: [
                { key: "j=0", value: "a ≠ b → todo 1+0", state: "active" },
                { key: "j=1", value: "b ≠ a → todo 1+1", state: "active" },
                { key: "j=2", value: "c ≠ b → todo 1+2", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "todo[1]", value: "{1, 2, 3}", state: "active" }] },
          ],
        },
        {
          title: "Window 2: todo = {} - fully matched",
          body:
            "`target[2..4] = abc` equals the stamp, so there is nothing to fix and `todo[2]` is empty.\n\nAn empty set is precisely the condition for stamping. Compute it first - the next step acts on it.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 2: "found", 3: "found", 4: "found" },
              window: { from: 2, to: 4 },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "window 2 vs stamp",
              entries: [
                { key: "j=0", value: "a = a → match", state: "found" },
                { key: "j=1", value: "b = b → match", state: "found" },
                { key: "j=2", value: "c = c → match", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "todo[2]", value: "{}", state: "found" }, { name: "verdict", value: "stampable", state: "found" }] },
          ],
        },
        {
          title: "Seed: stamp window 2",
          body:
            "The seeding loop records every window whose todo is empty: `order = [2]`. Its positions 2, 3 and 4 are marked done and pushed on the queue - each one may now unblock a neighbouring window.\n\n`q = [2, 3, 4]` and `left = 2`: three of the five positions are covered.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 2: "visited", 3: "visited", 4: "visited" },
              window: { from: 2, to: 4 },
            },
            {
              kind: "vars",
              items: [
                { name: "order", value: "[2]", state: "new" },
                { name: "q", value: "[2, 3, 4]" },
                { name: "left", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pop p = 2",
          body:
            "`p = 2` is a position that is now wildcard. Only windows containing it can benefit: from `max(0, 2-3+1) = 0` to `min(5-3, 2) = 2`, so windows 0, 1 and 2 are examined.\n\nWindow 2 is already finished; windows 0 and 1 still list position 2 in their todo sets.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "active", 1: "active", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "p", index: 2 }],
            },
            { kind: "vars", items: [{ name: "p", value: "2" }, { name: "windows", value: "0, 1, 2" }] },
          ],
        },
        {
          title: "Remove 2 from the todo sets",
          body:
            "Window 0: `{2} - {2} = {}` - empty, so window 0 becomes stampable. Window 1: `{1,2,3} - {2} = {1,3}` - still blocked by 1 and 3. Window 2 no longer contains 2, so it is skipped.\n\nOne position freed two windows' worth of information at once.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "todo after p = 2",
              entries: [
                { key: "window 0", value: "{2} → {} ✓", state: "found" },
                { key: "window 1", value: "{1,2,3} → {1,3}", state: "active" },
                { key: "window 2", value: "{} → skip", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "visited", 3: "visited", 4: "visited" },
            },
          ],
        },
        {
          title: "Window 0 finished: order = [2, 0]",
          body:
            "Since `todo[0]` is empty, window 0 is recorded and its positions 0 and 1 are marked done: `left` goes from 2 to 0. Every position has been covered at least once.\n\nThe queue still holds `[3, 4, 0, 1]` - but there is nothing left to stamp.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "order", value: "[2, 0]", state: "new" },
                { name: "done", value: "{0,1,2,3,4}" },
                { name: "left", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "while q and left → stop early",
          body:
            "The condition has two parts: a non-empty queue **and** uncovered positions. `left = 0` makes it false, so the loop exits although the queue is not empty.\n\nWithout the `left` check the run would continue, finish window 1 as well, and return `[1, 0, 2]` - also a valid stamping. The sequence is not unique; this version stops at the canonical `[0, 2]`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "q", value: "[3, 4, 0, 1]" },
                { name: "left", value: "0" },
                { name: "q and left", value: "False → exit", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return reversed(order) = [0, 2]",
          body:
            "The undo order `[2, 0]` reversed is `[0, 2]`. Each window is finished at most once and each position enters the queue at most once, so the work is O(n·m) - every window/position pair is charged once.\n\nCompare with the naive version, which rescanned all windows after every single undo.",
          pseudoLine: 14,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[0, 2]", sub: "O(n · m) time · O(n · m) space" },
          ],
        },
      ],
    },
  ],
};
