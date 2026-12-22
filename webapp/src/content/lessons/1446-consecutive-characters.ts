import type { Lesson } from "../../lib/types";

export const consecutiveCharacters: Lesson = {
  question: 1446,
  statement:
    "The **power** of a string is the length of its longest substring that contains only one unique character. Given a string `s`, return the power of `s`.",
  example: {
    input: 's = "leetcode"',
    output: "2",
    explanation: 'The longest run is "ee" at indices 1-2.',
  },
  tags: ["String"],
  approaches: [
    {
      id: "expand-every-start",
      name: "Expand from every start",
      tagline: "For each index, walk right while the character stays the same. Keep the longest walk.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(len(s)):",
        "    length = 1",
        "    while i + length < len(s) and s[i + length] == s[i]:",
        "        length += 1",
        "    best = max(best, length)",
        "return best",
      ],
      code: `def max_power(s):
    best = 0
    for i in range(len(s)):
        length = 1
        while i + length < len(s) and s[i + length] == s[i]:
            length += 1
        best = max(best, length)
    return best`,
      steps: [
        {
          title: "Initialize best = 0",
          body:
            "The power is the longest stretch of one repeated character. `best` stores the champion so far - before checking anything it is 0.\n\nWe will try every index as the start of a run and measure how far it stretches.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["l", "e", "e", "t", "c", "o", "d", "e"] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Pin i = 0, length = 1",
          body:
            "Start a run at `i = 0`, the character `'l'`. Any run includes at least its starting character, so `length` begins at 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "length", value: "1" }] },
          ],
        },
        {
          title: "s[1] = e vs s[0] = l",
          body:
            "The while condition asks two things: is `i + length` still inside the string, and is that next character equal to the run's character?\n\nHere `i + length = 1` is valid, but `s[1] = 'e'` differs from `s[0] = 'l'` - the run cannot grow.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "e ≠ l", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "condition", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "best = max(0, 1) = 1",
          body:
            "The run ended with length 1, so compare it with the champion: `max(0, 1) = 1`. `best` becomes 1.\n\nIndex 0 is done - no run starting later can reuse it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited" },
            },
            { kind: "calc", left: "best", op: "=", right: "max(0, 1)", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Pin i = 1, length = 1",
          body:
            "Move the start to `i = 1`, the character `'e'`, and reset `length` to 1.\n\nThis time the neighbour to the right is also `'e'`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "length", value: "1" }] },
          ],
        },
        {
          title: "s[2] = e equals s[1] = e",
          body:
            "`i + length = 2` is inside the string and `s[2] = 'e'` equals `s[1] = 'e'` - the while condition holds, so the run may extend.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "active", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "e = e", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "condition", value: "True", state: "found" }] },
          ],
        },
        {
          title: "length = 1 + 1 = 2",
          body:
            "The matching character joins the run: `length += 1` makes it 2. The window `[1..2]` now covers `\"ee\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "active", 2: "active" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "length", value: "2", state: "new" }] },
          ],
        },
        {
          title: "s[3] = t vs s[1] = e",
          body:
            "Test the next character: `s[3] = 't'` is not `'e'`. The while condition fails, so this run stops at length 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "active", 2: "visited", 3: "compare" },
              connectors: [{ from: 1, to: 3, label: "t ≠ e", tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "condition", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "best = max(1, 2) = 2",
          body:
            "The new run is longer than the champion: `max(1, 2) = 2`. `best` becomes 2, the length of `\"ee\"`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "found", 2: "found" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "best", op: "=", right: "max(1, 2)", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Every remaining start - `t`, `c`, `o`, `d`, `e` - has a different neighbour, so each run is length 1 and `best` stays 2.\n\nAfter all starts are tried, return 2.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "The cost of restarting",
            text: "Every start rescans the same characters. On a string of n equal characters the while loop runs n-1 times per start - about n²/2 comparisons in total.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
              window: { from: 1, to: 2 },
            },
            { kind: "answer", label: "return", value: "2", sub: 'the run "ee"' },
          ],
        },
      ],
    },
    {
      id: "group-the-runs",
      name: "Group the runs",
      tagline: "itertools.groupby hands you each block of equal characters; keep the longest block.",
      time: "O(n)",
      space: "O(n) worst case (one huge group)",
      pseudocode: [
        "best = 0",
        "for _, group in groupby(s):",
        "    run = list(group)",
        "    best = max(best, len(run))",
        "return best",
      ],
      code: `from itertools import groupby


def max_power(s):
    best = 0
    for _, group in groupby(s):
        run = list(group)
        best = max(best, len(run))
    return best`,
      steps: [
        {
          title: "groupby splits s into runs",
          body:
            '`itertools.groupby` walks the string and hands back one maximal block of equal characters at a time as `(character, group)`.\n\nOn `s = "abbcccddddeeeeedcba"` the blocks are `a`, `bb`, `ccc`, `dddd`, `eeeee`, then the singletons `d`, `c`, `b`, `a`. `best` starts at 0.',
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "c", "c", "c", "d", "d", "d", "d", "e", "e", "e", "e", "e", "d", "c", "b", "a"],
              caption: "consecutive equal characters form one group",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Run a: best = max(0, 1) = 1",
          body:
            "The first group is a single `'a'`: `run = ['a']`, length 1.\n\nThe champion becomes `max(0, 1) = 1`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "c", "c", "c", "d", "d", "d", "d", "e", "e", "e", "e", "e", "d", "c", "b", "a"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "best", op: "=", right: "max(0, 1)", result: "1" },
            { kind: "vars", items: [{ name: "run", value: "a → 1" }, { name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Run bb: best = max(1, 2) = 2",
          body: "Next block `bb` has length 2. The champion grows: `max(1, 2) = 2`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "c", "c", "c", "d", "d", "d", "d", "e", "e", "e", "e", "e", "d", "c", "b", "a"],
              states: { 1: "visited", 2: "active" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "best", op: "=", right: "max(1, 2)", result: "2" },
            { kind: "vars", items: [{ name: "run", value: "bb → 2" }, { name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Run ccc: best = max(2, 3) = 3",
          body: "`ccc` has length 3 - a new champion: `max(2, 3) = 3`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "c", "c", "c", "d", "d", "d", "d", "e", "e", "e", "e", "e", "d", "c", "b", "a"],
              states: { 3: "visited", 4: "visited", 5: "active" },
              window: { from: 3, to: 5 },
            },
            { kind: "calc", left: "best", op: "=", right: "max(2, 3)", result: "3" },
            { kind: "vars", items: [{ name: "run", value: "ccc → 3" }, { name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Run dddd: best = max(3, 4) = 4",
          body: "Four `d`s in a row: `max(3, 4) = 4`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "c", "c", "c", "d", "d", "d", "d", "e", "e", "e", "e", "e", "d", "c", "b", "a"],
              states: { 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              window: { from: 6, to: 9 },
            },
            { kind: "calc", left: "best", op: "=", right: "max(3, 4)", result: "4" },
            { kind: "vars", items: [{ name: "run", value: "dddd → 4" }, { name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Run eeeee: best = max(4, 5) = 5",
          body: "Five `e`s - the longest run in this string: `max(4, 5) = 5`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "c", "c", "c", "d", "d", "d", "d", "e", "e", "e", "e", "e", "d", "c", "b", "a"],
              states: { 10: "visited", 11: "visited", 12: "visited", 13: "visited", 14: "active" },
              window: { from: 10, to: 14 },
            },
            { kind: "calc", left: "best", op: "=", right: "max(4, 5)", result: "5" },
            { kind: "vars", items: [{ name: "run", value: "eeeee → 5" }, { name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "The tail groups are singletons",
          body:
            "The remaining blocks are `d`, `c`, `b`, `a` - each length 1, so `max(5, 1) = 5` leaves `best` unchanged.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "c", "c", "c", "d", "d", "d", "d", "e", "e", "e", "e", "e", "d", "c", "b", "a"],
              states: { 15: "muted", 16: "muted", 17: "muted", 18: "muted" },
              window: { from: 15, to: 18 },
            },
            { kind: "calc", left: "best", op: "=", right: "max(5, 1)", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5" }] },
          ],
        },
        {
          title: "Return best = 5",
          body:
            "`groupby` has no blocks left, so the loop ends and `best` is returned.\n\nOne pass over the string, and the champion is the run of five `e`s.",
          pseudoLine: 5,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why the space is O(n)",
            text: "groupby itself is lazy, but list(group) materializes one whole block - in the worst case a single run of n characters.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "b", "c", "c", "c", "d", "d", "d", "d", "e", "e", "e", "e", "e", "d", "c", "b", "a"],
              states: { 10: "found", 11: "found", 12: "found", 13: "found", 14: "found" },
              window: { from: 10, to: 14 },
            },
            { kind: "answer", label: "return", value: "5", sub: '"eeeee"' },
          ],
        },
      ],
    },
    {
      id: "running-counter",
      name: "Running counter",
      tagline: "One left-to-right pass: extend count when a character repeats, reset it otherwise.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = count = 1",
        "for i in range(1, len(s)):",
        "    if s[i] == s[i-1]:",
        "        count += 1",
        "    else:",
        "        count = 1",
        "    best = max(best, count)",
        "return best",
      ],
      code: `def max_power(s):
    best = count = 1
    for i in range(1, len(s)):
        if s[i] == s[i - 1]:
            count += 1
        else:
            count = 1
        best = max(best, count)
    return best`,
      steps: [
        {
          title: "A run is at least 1",
          body:
            "`count` is the length of the run ending at the previous character, and `best` is the longest run seen. Both start at 1 - even one character is a run.\n\nNow scan from index 1 and compare each character with its left neighbour.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "best", value: "1" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "i = 1: e vs l",
          body:
            "Compare `s[1] = 'e'` with `s[0] = 'l'`. They differ, so the run that ended at index 0 is over.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "e ≠ l", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "condition", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Different → count = 1",
          body:
            "The `else` branch resets the counter: the run ending at index 1 is just `'e'` itself, length 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "muted" }] },
          ],
        },
        {
          title: "best = max(1, 1) = 1",
          body: "The champion does not change: `max(1, 1) = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "best", op: "=", right: "max(1, 1)", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 2: e vs e",
          body:
            "Now `s[2] = 'e'` equals `s[1] = 'e'` - the run continues, so the `if` branch will fire.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "e = e", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "condition", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Equal → count = 2",
          body: "The counter grows by one: `count = 1 + 1 = 2`. The run `\"ee\"` is now two characters long.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "active", 2: "active" },
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "best = max(1, 2) = 2",
          body: "A new champion: the run of two `e`s beats the previous best.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "best", op: "=", right: "max(1, 2)", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 3: t vs e",
          body: "`s[3] = 't'` differs from `s[2] = 'e'` - the run `\"ee\"` ends here.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "t ≠ e", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "condition", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Reset: count = 1",
          body:
            "The `else` branch puts the counter back to 1. `best` stays 2 because `max(2, 1) = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "muted" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "From index 4 on, `c`, `o`, `d`, `e` never match their predecessor, so `count` keeps resetting to 1 and `best` never exceeds 2.\n\nThe loop ends and returns 2 - one pass, constant extra space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
              window: { from: 1, to: 2 },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
