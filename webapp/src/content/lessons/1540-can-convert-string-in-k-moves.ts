import type { Lesson } from "../../lib/types";

export const canConvertStringInKMoves: Lesson = {
  question: 1540,
  statement:
    "Given two strings `s` and `t` and an integer `k`, return `true` if `s` can be turned into `t` in at most `k` moves. In the i-th move you may pick one index that was never picked before and shift its character `i` times (wrapping `z` back to `a`). Each index can be picked at most once.",
  example: {
    input: 's = "input", t = "ouput", k = 9',
    output: "true",
    explanation: "In move 6, 'i' is shifted 6 times to 'o'; in move 7, 'n' is shifted 7 times to 'u'. The other characters already match.",
  },
  tags: ["String", "Hash Table", "Math"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate the moves",
      tagline: "Play moves 1..k in order and fix any index whose required shift equals the move number mod 26.",
      time: "O(k · n)",
      space: "O(n)",
      pseudocode: [
        "chars = list(s)",
        "for move in 1..k:",
        "    for i, (a, b) in enumerate(zip(chars, t)):",
        "        d = (ord(b) - ord(a)) % 26",
        "        if d and d == move % 26:",
        "            chars[i] = b",
        "            break",
        "return chars == list(t)",
      ],
      code: `def can_convert(s, t, k):
    if len(s) != len(t):
        return False
    chars = list(s)
    for move in range(1, k + 1):
        for i, (a, b) in enumerate(zip(chars, t)):
            d = (ord(b) - ord(a)) % 26
            if d and d == move % 26:
                chars[i] = b
                break
    return chars == list(t)`,
      steps: [
        {
          title: "Work on a copy of s",
          body:
            "The i-th move shifts a character exactly `i` times, so after move i a letter has advanced `i % 26` places. To reach `t[i]` we need index i to be picked on a move whose number is congruent to its required shift.\n\nStart with `chars = list(s)` and `move = 1`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "chars", values: ["i", "n", "p", "u", "t"], chars: true },
            { kind: "array", label: "t", values: ["o", "u", "p", "u", "t"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "k", value: "9" },
                { name: "move", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Move 1 · i → o needs 6",
          body:
            "For index 0, compute the needed shift: `(ord('o') - ord('i')) % 26`. With `a = 0, ..., z = 25` that is `14 - 8 = 6`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["i", "n", "p", "u", "t"],
              chars: true,
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "t",
              values: ["o", "u", "p", "u", "t"],
              chars: true,
              states: { 0: "compare" },
            },
            { kind: "calc", label: "d = ('o' − 'i') mod 26", left: "14", op: "−", right: "8", result: "6" },
          ],
        },
        {
          title: "Move 1 · 6 ≠ 1 and 7 ≠ 1 → nothing",
          body:
            "The move number matters: move 1 can only help an index that needs a shift of `1 % 26 = 1`. Index 0 needs 6, index 1 needs `20 - 13 = 7`, and p, u, t need 0.\n\nNo match, so this move does nothing.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["i", "n", "p", "u", "t"],
              chars: true,
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", left: "6", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Moves 2-5 · still no match",
          body:
            "Move 2 looks for a shift of 2, move 3 for 3, and so on. The only shifts still needed are 6 and 7 - none of the moves 2..5 can use them.\n\nThe small number under each character is the shift it still needs.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["i", "n", "p", "u", "t"],
              chars: true,
              indexLabels: [6, 7, 0, 0, 0],
              caption: "shift still needed under each character",
            },
            { kind: "vars", items: [{ name: "move", value: "5" }] },
          ],
        },
        {
          title: "Move 6 · 6 == 6 → chars[0] = 'o'",
          body:
            "Move 6 shifts by `6 % 26 = 6`, exactly what index 0 needs. Set `chars[0] = 'o'` and `break` - only one index may be fixed per move.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["o", "n", "p", "u", "t"],
              chars: true,
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "t",
              values: ["o", "u", "p", "u", "t"],
              chars: true,
              states: { 0: "found" },
            },
            { kind: "calc", left: "6", op: "==", right: "6", result: "True", verdict: "match", verdictText: "move 6 fits index 0" },
          ],
        },
        {
          title: "Move 7 · 7 == 7 → chars[1] = 'u'",
          body: "Next move shifts by 7, which is exactly what index 1 needs: `chars[1] = 'u'`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["o", "u", "p", "u", "t"],
              chars: true,
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "array",
              label: "t",
              values: ["o", "u", "p", "u", "t"],
              chars: true,
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "7", op: "==", right: "7", result: "True", verdict: "match", verdictText: "move 7 fits index 1" },
          ],
        },
        {
          title: "Moves 8-9 · nothing left → True",
          body:
            "Every remaining shift is 0, so moves 8 and 9 are wasted. The loop ends and `chars == list(t)` is true.\n\nCorrect - but note that the loop runs `k` times even when nothing can happen.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "chars",
              values: ["o", "u", "p", "u", "t"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "true", sub: "s converted into t" },
          ],
        },
      ],
    },
    {
      id: "count-shifts",
      name: "Count each shift",
      tagline: "A shift of d can only use moves d, d + 26, d + 52, ... - the c-th index needing d waits for d + 26(c − 1).",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = [0] * 26",
        "for a, b in zip(s, t):",
        "    d = (ord(b) - ord(a)) % 26",
        "    if d == 0: continue",
        "    count[d] += 1",
        "    move = d + 26 * (count[d] - 1)",
        "    if move > k: return False",
        "return True",
      ],
      code: `def can_convert(s, t, k):
    if len(s) != len(t):
        return False
    count = [0] * 26
    for a, b in zip(s, t):
        d = (ord(b) - ord(a)) % 26
        if d == 0:
            continue
        count[d] += 1
        move = d + 26 * (count[d] - 1)
        if move > k:
            return False
    return True`,
      steps: [
        {
          title: "Pair up s and t",
          body:
            "Instead of simulating moves, ask each index: **which move number can I use?** A shift of d needs a move m with `m % 26 == d`. Keep a counter per shift, and `k = 9` as the budget.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", values: ["i", "n", "p", "u", "t"], chars: true },
            { kind: "array", label: "t", values: ["o", "u", "p", "u", "t"], chars: true },
            { kind: "hash", label: "count", entries: [], emptyHint: "no shifts counted yet" },
            { kind: "vars", items: [{ name: "k", value: "9" }] },
          ],
        },
        {
          title: "i → o: 14 − 8 = 6",
          body: "First pair needs shift 6.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["i", "n", "p", "u", "t"],
              chars: true,
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "t",
              values: ["o", "u", "p", "u", "t"],
              chars: true,
              states: { 0: "compare" },
            },
            { kind: "calc", left: "14", op: "−", right: "8", result: "6" },
          ],
        },
        {
          title: "count[6] = 1 → move = 6 + 26·0 = 6",
          body:
            "This is the first index needing 6, so it can take the earliest move of that residue: `6 + 26 · (1 - 1) = 6`.\n\nIf a second index also needed 6 it could not share move 6 - it would wait for 32, a third for 58, and so on.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "count", entries: [{ key: "6", value: "1", state: "new" }] },
            { kind: "calc", label: "move = d + 26·(count[d] − 1)", left: "6", op: "+", right: "0", result: "6" },
          ],
        },
        {
          title: "6 ≤ 9 → doable",
          body: "The needed move fits in the budget.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "6", op: "<=", right: "9", result: "True", verdict: "match", verdictText: "within k moves" },
            { kind: "hash", label: "count", entries: [{ key: "6", value: "1" }] },
          ],
        },
        {
          title: "n → u: 20 − 13 = 7",
          body: "Second pair needs shift 7.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["i", "n", "p", "u", "t"],
              chars: true,
              states: { 1: "active" },
            },
            {
              kind: "array",
              label: "t",
              values: ["o", "u", "p", "u", "t"],
              chars: true,
              states: { 1: "compare" },
            },
            { kind: "calc", left: "20", op: "−", right: "13", result: "7" },
          ],
        },
        {
          title: "count[7] = 1 → move = 7",
          body: "First index needing 7, so the earliest move is 7 itself.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "6", value: "1" },
                { key: "7", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "move = d + 26·(count[d] − 1)", left: "7", op: "+", right: "0", result: "7" },
          ],
        },
        {
          title: "7 ≤ 9 → doable",
          body: "Also inside the budget.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "7", op: "<=", right: "9", result: "True", verdict: "match", verdictText: "within k moves" },
            { kind: "hash", label: "count", entries: [{ key: "6", value: "1" }, { key: "7", value: "1" }] },
          ],
        },
        {
          title: "p → p: 15 − 15 = 0 → skip",
          body: "Equal characters need no move at all, so `continue` jumps to the next pair.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["i", "n", "p", "u", "t"],
              chars: true,
              states: { 2: "muted" },
            },
            {
              kind: "array",
              label: "t",
              values: ["o", "u", "p", "u", "t"],
              chars: true,
              states: { 2: "muted" },
            },
            { kind: "calc", left: "15", op: "−", right: "15", result: "0" },
          ],
        },
        {
          title: "u and t already match → skip",
          body: "Both remaining pairs have shift 0 as well.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["i", "n", "p", "u", "t"],
              chars: true,
              states: { 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "array",
              label: "t",
              values: ["o", "u", "p", "u", "t"],
              chars: true,
              states: { 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "d", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "All pairs checked → True",
          body:
            "The largest move any index needs is 7, and `7 ≤ k = 9`, so the conversion is possible.\n\nOne pass over the strings - no simulation of k moves. Check the collision case: s = \"abc\", t = \"bcd\" needs three shifts of 1, i.e. moves 1, 27 and 53 - with k = 10 that fails.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "6", value: "1", state: "found" },
                { key: "7", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "latest needed move 7 ≤ k = 9" },
          ],
        },
      ],
    },
  ],
};
