import type { Lesson } from "../../lib/types";

export const minimumJumpsToReachHome: Lesson = {
  question: 1654,
  statement:
    "A bug starts at position 0 of an infinite number line and wants to reach position `x`. A forward jump moves it exactly `a`, a backward jump exactly `b`. It may never land on a forbidden position, never move before 0, and never jump backward twice in a row. Return the minimum number of jumps to reach `x`, or -1 if it is impossible.",
  example: {
    input: "forbidden = [14, 4, 18, 1, 15], a = 3, b = 15, x = 9",
    output: "3",
    explanation: "0 → 3 → 6 → 9: three forward jumps.",
  },
  tags: ["Breadth-First Search", "Dynamic Programming", "Array"],
  approaches: [
    {
      id: "bfs-safe-window",
      name: "BFS with a safe window",
      tagline: "Explore positions level by level, tracking whether the last jump was backward.",
      time: "O(max(x, max forbidden) + a + b)",
      space: "O(max(x, max forbidden) + a + b)",
      pseudocode: [
        "banned = set(forbidden)",
        "limit = max(x, max(forbidden)) + 2a + b",
        "q = [(0, can_back=True, 0)]; seen = {(0, True)}",
        "while q:",
        "    pos, can_back, dist = pop_left(q)",
        "    if pos == x: return dist",
        "    for nxt, nxt_back in ((pos + a, True), (pos - b, False)):",
        "        if nxt < 0 or nxt > limit or nxt in banned: continue",
        "        if not nxt_back and not can_back: continue",
        "        if (nxt, nxt_back) not in seen:",
        "            seen.add((nxt, nxt_back)); push_right(q, (nxt, nxt_back, dist + 1))",
        "return -1",
      ],
      code: `from collections import deque

def min_jumps(forbidden, a, b, x):
    banned = set(forbidden)
    limit = max(x, max(forbidden)) + 2 * a + b
    q = deque([(0, True, 0)])
    seen = {(0, True)}
    while q:
        pos, can_back, dist = q.popleft()
        if pos == x:
            return dist
        for nxt, nxt_back in ((pos + a, True), (pos - b, False)):
            if nxt < 0 or nxt > limit or nxt in banned:
                continue
            if not nxt_back and not can_back:
                continue
            if (nxt, nxt_back) not in seen:
                seen.add((nxt, nxt_back))
                q.append((nxt, nxt_back, dist + 1))
    return -1`,
      steps: [
        {
          title: "Forbidden set and a window",
          body:
            "The bug may never land on a forbidden position, so those become a set for fast checks: `{1, 4, 14, 15, 18}`.\n\nThe line is infinite, so BFS also needs an upper bound. `max(x, max forbidden) + 2a + b = 18 + 6 + 15 = 39` allows one full jump cycle of slack past the farthest point that matters - a shortest path never needs to climb higher than that.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
              states: { 1: "out", 4: "out", 14: "out", 15: "out", 18: "out" },
              caption: "dimmed cells are forbidden · the search window is 0..39",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "9" },
                { name: "a", value: "3" },
                { name: "b", value: "15" },
                { name: "limit", value: "39" },
              ],
            },
          ],
        },
        {
          title: "Queue starts at (0, True, 0)",
          body:
            "Each queue entry is a triple: the position, a `can_back` flag (may the **next** jump go backward?) and the jumps taken so far.\n\n`seen` stores `(pos, can_back)` pairs, not just positions - arriving at the same spot right after a backward jump leaves fewer future options than arriving after a forward one.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "q", values: ["(0, True, 0)"] },
            { kind: "hash", label: "seen", entries: [{ key: "(0, True)", value: "start" }] },
          ],
        },
        {
          title: "Pop 0: try both jumps",
          body:
            "Pop `(0, True, 0)`. It is not 9 yet, so compute both candidate moves: forward `0 + 3 = 3`, backward `0 - 15 = -15`.\n\n`-15` is below 0, so the backward move dies immediately. The forward one survives - 3 is in range, not forbidden and unseen.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
              states: { 0: "active", 1: "out", 4: "out", 14: "out", 15: "out", 18: "out" },
              pointers: [{ name: "pos", index: 0 }],
            },
            { kind: "calc", label: "forward", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "calc",
              label: "backward",
              left: "0",
              op: "−",
              right: "15",
              result: "−15",
              verdict: "too-small",
              verdictText: "negative → rejected",
            },
          ],
        },
        {
          title: "Push (3, True, 1)",
          body:
            "All three guards pass for 3: inside the window (`3 ≤ 39`), not forbidden, and `(3, True)` unseen. Append it with `dist + 1 = 1`.\n\nThe bug is now at 3, one jump from the start.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "array", label: "q", values: ["(3, True, 1)"] },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(0, True)", value: "seen" },
                { key: "(3, True)", value: "new", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
              states: { 0: "visited", 3: "active", 1: "out", 4: "out", 14: "out", 15: "out", 18: "out" },
              pointers: [{ name: "pos", index: 3 }],
            },
          ],
        },
        {
          title: "Pop 3 → push 6",
          body:
            "`3 + 3 = 6` passes the same guards, while `3 - 15 = -12` is negative again and rejected. Enqueue `(6, True, 2)`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "forward", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "calc",
              label: "backward",
              left: "3",
              op: "−",
              right: "15",
              result: "−12",
              verdict: "too-small",
              verdictText: "negative → rejected",
            },
            { kind: "array", label: "q", values: ["(6, True, 2)"] },
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
              states: { 0: "visited", 3: "visited", 6: "active", 1: "out", 4: "out", 14: "out", 15: "out", 18: "out" },
              pointers: [{ name: "pos", index: 6 }],
            },
          ],
        },
        {
          title: "Pop 6 → push 9",
          body:
            "`6 + 3 = 9` is legal, `6 - 15 = -9` is not. Enqueue `(9, True, 3)` - and note that 9 is not one of the forbidden positions.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "forward", left: "6", op: "+", right: "3", result: "9" },
            {
              kind: "calc",
              label: "backward",
              left: "6",
              op: "−",
              right: "15",
              result: "−9",
              verdict: "too-small",
              verdictText: "negative → rejected",
            },
            { kind: "array", label: "q", values: ["(9, True, 3)"] },
          ],
        },
        {
          title: "Pop 9: pos == x → return 3",
          body:
            "`9 == x`, so return the stored distance: **3**. BFS pops states in nondecreasing distance order, so the first time x leaves the queue the answer is minimal.\n\nThe path was `0 → 3 → 6 → 9`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
              states: { 0: "visited", 3: "visited", 6: "visited", 9: "found", 1: "out", 4: "out", 14: "out", 15: "out", 18: "out" },
              pointers: [{ name: "pos", index: 9 }],
            },
            { kind: "answer", label: "return", value: "3", sub: "0 → 3 → 6 → 9" },
          ],
        },
      ],
    },
    {
      id: "bfs-back-state",
      name: "BFS with the backward-state",
      tagline: "Same search, but with a provably tight window and (position, can_back) as the node.",
      time: "O(max(x, max forbidden) + a + b)",
      space: "O(max(x, max forbidden) + a + b)",
      pseudocode: [
        "max_f = max(forbidden)",
        "limit = x + b if a >= b else max(x, max_f) + a + (b + a)",
        "seen = {(p, back) for p in forbidden for back in (True, False)}",
        "q = [(0, True, 0)]; seen.add((0, True))",
        "while q:",
        "    pos, can_back, dist = pop_left(q)",
        "    if pos == x: return dist",
        "    if pos + a <= limit and (pos + a, True) not in seen:",
        "        seen.add((pos + a, True)); push_right(q, (pos + a, True, dist + 1))",
        "    if can_back and pos - b >= 0 and (pos - b, False) not in seen:",
        "        seen.add((pos - b, False)); push_right(q, (pos - b, False, dist + 1))",
        "return -1",
      ],
      code: `from collections import deque

def min_jumps(forbidden, a, b, x):
    max_f = max(forbidden)
    limit = x + b if a >= b else max(x, max_f) + a + (b + a)
    seen = {(p, back) for p in forbidden for back in (True, False)}
    q = deque([(0, True, 0)])
    seen.add((0, True))
    while q:
        pos, can_back, dist = q.popleft()
        if pos == x:
            return dist
        if pos + a <= limit and (pos + a, True) not in seen:
            seen.add((pos + a, True))
            q.append((pos + a, True, dist + 1))
        if can_back and pos - b >= 0 and (pos - b, False) not in seen:
            seen.add((pos - b, False))
            q.append((pos - b, False, dist + 1))
    return -1`,
      steps: [
        {
          title: "A tight window: x + b = 16",
          body:
            "When `a >= b` a much smaller cap is enough: never go past `x + b`. Overshooting x by more than one backward jump can never help - the only way back down is b-jumps, so the extra climb just adds jumps.\n\nThis walkthrough follows LeetCode's third example: `forbidden = [1,6,2,14,5,17,4], a = 16, b = 9, x = 7`, so `limit = 7 + 9 = 16`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "number line · window 0..16",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
              states: { 1: "out", 2: "out", 4: "out", 5: "out", 6: "out", 14: "out", 17: "out" },
              window: { from: 0, to: 16 },
              pointers: [{ name: "x", index: 7 }],
              caption: "17 is forbidden anyway - and it lies outside the window",
            },
            { kind: "calc", label: "limit", left: "7", op: "+", right: "9", result: "16" },
          ],
        },
        {
          title: "Blocked positions: both states",
          body:
            "A forbidden position may never be entered, no matter which direction we came from or may go next. So both `(p, True)` and `(p, False)` are marked seen before the search starts: `{1, 2, 4, 5, 6, 14, 17} × {True, False}`.\n\nMarking them seen is enough - BFS only enqueues states that are not seen.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "seen (pre-filled from forbidden)",
              entries: [
                { key: "1", value: "(1, True) · (1, False)", state: "muted" },
                { key: "2", value: "(2, True) · (2, False)", state: "muted" },
                { key: "4", value: "(4, True) · (4, False)", state: "muted" },
                { key: "5", value: "(5, True) · (5, False)", state: "muted" },
                { key: "6", value: "(6, True) · (6, False)", state: "muted" },
                { key: "14", value: "(14, True) · (14, False)", state: "muted" },
                { key: "17", value: "(17, True) · (17, False)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Queue starts at (0, True, 0)",
          body:
            "The start state is `(0, True)` at distance 0 - 0 is not forbidden, so nothing blocks it. It is added to `seen` as well, so the search never comes back to it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "q", values: ["(0, True, 0)"] },
            { kind: "hash", label: "seen", entries: [{ key: "(0, True)", value: "start", state: "new" }] },
          ],
        },
        {
          title: "Pop (0, True): forward 16 fits",
          body:
            "Pop the only state. `0 ≠ 7`. Forward: `0 + 16 = 16`, and `16 ≤ limit = 16` - just inside the window - while 16 is not forbidden and `(16, True)` is unseen. Enqueue it at distance 1.\n\nBackward: `0 - 9 = -9 < 0`, rejected.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
              states: { 0: "active", 16: "compare", 1: "out", 2: "out", 4: "out", 5: "out", 6: "out", 14: "out", 17: "out" },
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "calc",
              label: "forward",
              left: "0",
              op: "+",
              right: "16",
              result: "16",
              verdict: "match",
              verdictText: "16 ≤ limit 16 → allowed",
            },
            {
              kind: "calc",
              label: "backward",
              left: "0",
              op: "−",
              right: "9",
              result: "−9",
              verdict: "too-small",
              verdictText: "negative → rejected",
            },
            { kind: "array", label: "q after", values: ["(16, True, 1)"] },
          ],
        },
        {
          title: "Pop (16, True): 32 is outside, go back to 7",
          body:
            "`16 ≠ 7`. Forward: `16 + 16 = 32`, which is **greater than the limit 16** - pruned. That is exactly what the tight window buys: a whole useless branch disappears.\n\nBackward is allowed (`can_back = True`), lands on `16 - 9 = 7 ≥ 0`, not forbidden, and `(7, False)` is unseen - enqueue `(7, False, 2)`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
              states: { 0: "visited", 16: "active", 7: "compare", 1: "out", 2: "out", 4: "out", 5: "out", 6: "out", 14: "out", 17: "out" },
              pointers: [{ name: "pos", index: 16 }],
              connectors: [{ from: 16, to: 7, label: "−9", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "forward",
              left: "16",
              op: "+",
              right: "16",
              result: "32",
              verdict: "too-big",
              verdictText: "32 > limit 16 → prune",
            },
            {
              kind: "calc",
              label: "backward",
              left: "16",
              op: "−",
              right: "9",
              result: "7",
              verdict: "match",
              verdictText: "allowed → enqueue",
            },
            { kind: "array", label: "q after", values: ["(7, False, 2)"] },
          ],
        },
        {
          title: "Pop (7, False): pos == x → return 2",
          body:
            "The state `(7, False)` reaches the front and its position equals `x`. BFS pops in nondecreasing distance order, so 2 is the minimum number of jumps.\n\nThe `False` flag says the last jump was backward, so another backward jump would be illegal - but we have already arrived. Answer: **2**, via `0 → 16 → 7`.",
          pseudoLine: 7,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the flag is part of the state",
            text: "(7, False) and (7, True) are different nodes: from the first one you may not jump backward again. Collapsing them into a single visited position would silently allow illegal paths.",
          },
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
              states: { 0: "visited", 16: "visited", 7: "found", 1: "out", 2: "out", 4: "out", 5: "out", 6: "out", 14: "out", 17: "out" },
              pointers: [{ name: "pos", index: 7 }],
            },
            { kind: "answer", label: "return", value: "2", sub: "0 → 16 → 7" },
          ],
        },
      ],
    },
  ],
};
