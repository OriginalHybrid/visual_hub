import type { Lesson } from "../../lib/types";

export const splitAStringInBalancedStrings: Lesson = {
  question: 1221,
  statement:
    "A balanced string has the same number of `L` and `R`. Given a balanced string `s`, split it into as many balanced substrings as possible and return that maximum number. (A substring is a contiguous piece, and every piece of the split must balance on its own.)",
  example: {
    input: 's = "RLRRLLRLRL"',
    output: "4",
    explanation: 'Split as "RL" | "RRLL" | "RL" | "RL" - 4 balanced pieces, and no split can produce 5.',
  },
  tags: ["String", "Greedy", "Counting"],
  approaches: [
    {
      id: "every-cut-mask",
      name: "Try every cut mask",
      tagline: "There are 2ⁿ⁻¹ ways to place cuts - validate each split and keep the largest.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "for mask in all 2^(n-1) ways to cut between characters:",
        "    pieces = split s according to mask",
        "    if every piece has equal L and R:",
        "        best = max(best, len(pieces))",
        "return best",
      ],
      code: `def balanced_string_split(s):
    n, best = len(s), 0
    for mask in range(1 << (n - 1)):
        pieces, start = [], 0
        for k in range(n - 1):
            if mask >> k & 1:
                pieces.append(s[start:k + 1])
                start = k + 1
        pieces.append(s[start:])
        if all(p.count("L") == p.count("R") for p in pieces):
            best = max(best, len(pieces))
    return best`,
      steps: [
        {
          title: "9 gaps → 512 cut masks",
          body:
            "A split is just a choice, for each of the 9 gaps between characters, of cut or no cut: `2⁹ = 512` masks. Bit `k` of `mask` set means a cut after `s[k]`.\n\n`best` starts at 0 and each mask is validated one by one.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              caption: "cuts can go in the 9 gaps between these 10 characters",
            },
            { kind: "calc", label: "masks", left: "2", op: "^", right: "9", result: "512" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "mask 0: one piece, 5 L and 5 R",
          body:
            "No cuts at all: the only piece is the whole string. Count first - five `L`s and five `R`s (the problem guarantees `s` is balanced).\n\n`5 == 5`, so the mask is valid with 1 piece and `best = max(0, 1) = 1`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              window: { from: 0, to: 9 },
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "L", value: "5" },
                { name: "R", value: "5" },
                { name: "pieces", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 511: every char alone",
          body:
            "Cut after every character: 10 pieces, each a single letter. A one-letter piece is never balanced - `R` has L = 0, R = 1 and `L` has L = 1, R = 0.\n\nOne bad piece rejects the whole mask, so `best` stays 1.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s (10 pieces)",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited" },
              caption: "the small number under each cell is its piece id",
            },
            {
              kind: "hash",
              label: "piece types",
              entries: [
                { key: "R", value: "L=0, R=1", state: "muted" },
                { key: "L", value: "L=1, R=0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "pieces", value: "10" }, { name: "balanced", value: "0 of 10" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "Could 5 pieces ever work?",
          body:
            "A balanced piece has equal L and R, so its length is even and at least 2. Five pieces from 10 characters therefore means every piece has length exactly 2 - the cuts are forced: `RL | RR | LL | RL | RL`.\n\nBut `RR` has L = 0, R = 2 and `LL` has L = 2, R = 0. No 5-piece mask is valid, so `best` can be at most 4.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "the only 5-piece split",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              indexLabels: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5],
              states: { 0: "found", 1: "found", 2: "out", 3: "out", 4: "out", 5: "out", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
            {
              kind: "hash",
              label: "each piece",
              entries: [
                { key: "piece 1", value: "RL · L=1 R=1 ✓", state: "found" },
                { key: "piece 2", value: "RR · L=0 R=2 ✗", state: "muted" },
                { key: "piece 3", value: "LL · L=2 R=0 ✗", state: "muted" },
                { key: "piece 4", value: "RL · L=1 R=1 ✓", state: "found" },
                { key: "piece 5", value: "RL · L=1 R=1 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "A 4-piece mask: best = 4",
          body:
            'Cuts after indices 1, 5 and 7 give `RL | RRLL | RL | RL`. Check every piece: 1 = 1, 2 = 2, 1 = 1, 1 = 1 - all balanced.\n\n4 pieces is valid, so `best = max(1, 4) = 4`, and since 5 is impossible this is the answer.',
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s (4 pieces)",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              indexLabels: [1, 1, 2, 2, 2, 2, 3, 3, 4, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
            {
              kind: "hash",
              label: "each piece",
              entries: [
                { key: "piece 1", value: "RL · L=1 R=1 ✓", state: "found" },
                { key: "piece 2", value: "RRLL · L=2 R=2 ✓", state: "found" },
                { key: "piece 3", value: "RL · L=1 R=1 ✓", state: "found" },
                { key: "piece 4", value: "RL · L=1 R=1 ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "After all 512 masks, the largest valid split has 4 pieces.\n\nCorrect but wasteful: almost every mask is rebuilt and re-counted even though only the cut positions change.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(2ⁿ · n) - every mask validated" }],
        },
      ],
    },
    {
      id: "prefix-balances",
      name: "Record every prefix balance",
      tagline: "L = +1, R = -1. Every time the running balance returns to 0, a balanced piece just closed.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "balances = [0]                 # before any character",
        "for ch in s:",
        '    delta = 1 if ch == "L" else -1',
        "    balances.append(balances[-1] + delta)",
        "return count of zeros in balances[1:]",
      ],
      code: `def balanced_string_split(s):
    balances = [0]
    for ch in s:
        balances.append(balances[-1] + (1 if ch == "L" else -1))
    return sum(1 for b in balances[1:] if b == 0)`,
      steps: [
        {
          title: "Prefix balance: L +1, R −1",
          body:
            "The balance of a prefix is `#L - #R` inside it. Before any character it is 0, so `balances = [0]`.\n\nA piece is balanced exactly when the balance at its two ends is equal. Pieces start right after a cut - where the balance is 0 - so a balanced piece is exactly a return to 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "array", label: "balances", values: [0], caption: "balances[k] = balance after the first k characters" },
            { kind: "vars", items: [{ name: "balance", value: "0" }] },
          ],
        },
        {
          title: "Read R: 0 − 1 = −1",
          body:
            "`R` counts as -1: `0 - 1 = -1`. Append it. Nothing is decided - this approach only records every prefix balance and interprets them at the end.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              states: { 0: "active" },
              pointers: [{ name: "next", index: 1 }],
            },
            { kind: "array", label: "balances", values: [0, -1], states: { 1: "active" } },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1" },
          ],
        },
        {
          title: "Read L: −1 + 1 = 0",
          body:
            "`L` counts as +1: `-1 + 1 = 0`. After `RL` the balance is back to 0 - the first balanced piece. It is recorded, not acted on yet.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "next", index: 2 }],
            },
            { kind: "array", label: "balances", values: [0, -1, 0], states: { 2: "found" } },
            { kind: "calc", left: "−1", op: "+", right: "1", result: "0", verdict: "match", verdictText: "back to 0" },
          ],
        },
        {
          title: "RR: 0 + 1 + 1 = 2",
          body:
            "The next two characters are both `R`: `0 + 1 = 1`, then `1 + 1 = 2`. The balance is as high as it gets in this string.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "compare" },
              pointers: [{ name: "next", index: 4 }],
            },
            { kind: "array", label: "balances", values: [0, -1, 0, 1, 2], states: { 2: "found", 4: "active" } },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "LL: 2 − 1 − 1 = 0",
          body:
            "Two `L`s bring it down: `2 - 1 = 1`, then `1 - 1 = 0`. Another zero after `RRLL` - the second balanced piece.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active", 5: "compare" },
              pointers: [{ name: "next", index: 6 }],
            },
            { kind: "array", label: "balances", values: [0, -1, 0, 1, 2, 1, 0], states: { 2: "found", 6: "found" } },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "back to 0" },
          ],
        },
        {
          title: "The last RLRL: two more zeros",
          body:
            "The last four characters are `RLRL`: `0 + 1 = 1`, `1 - 1 = 0`, `0 + 1 = 1`, `1 - 1 = 0`. The balance array is complete - every value was computed by one addition or subtraction.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active", 7: "compare", 8: "active", 9: "compare" },
            },
            {
              kind: "array",
              label: "balances",
              values: [0, -1, 0, 1, 2, 1, 0, 1, 0, 1, 0],
              states: { 0: "muted", 2: "found", 6: "found", 8: "found", 10: "found" },
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Count the zeros → 4",
          body:
            "Skip the leading 0 (that is the empty prefix, not a piece). Among the other prefixes exactly 4 balances are 0 - at positions 2, 6, 8 and 10 - so `sum(...) = 4`.\n\nWhy this is the maximum: every balanced piece must end on a zero, and all zeros are cut points of one valid split, so using all of them gives the most pieces. That is exactly what the next approach does directly.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "balances",
              values: [0, -1, 0, 1, 2, 1, 0, 1, 0, 1, 0],
              states: { 0: "muted", 2: "found", 6: "found", 8: "found", 10: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              caption: "index = characters consumed · the four zeros after index 0 are the cuts",
            },
            { kind: "vars", items: [{ name: "zeros in balances[1:]", value: "4", state: "found" }] },
            { kind: "answer", label: "return", value: "4", sub: "cut after 2, 6, 8 and 10 characters" },
          ],
        },
      ],
    },
    {
      id: "greedy-counter",
      name: "Greedy balance counter",
      tagline: "One running balance, and cut the moment it hits 0 - the O(1)-space version of the same idea.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "pieces, balance = 0, 0",
        "for ch in s:",
        '    balance += 1 if ch == "L" else -1',
        "    if balance == 0: pieces += 1",
        "return pieces",
      ],
      code: `def balanced_string_split(s):
    pieces, balance = 0, 0
    for ch in s:
        balance += 1 if ch == "L" else -1
        if balance == 0: pieces += 1
    return pieces`,
      steps: [
        {
          title: "Cut at the first zero",
          body:
            "Same balance as before, but now the balance array is not stored - only the current number. When it reaches 0 we cut immediately.\n\nWhy the earliest cut is optimal: any balanced first piece ends where the balance is 0, and the first zero is the earliest candidate. Cutting there leaves the rest of a later piece (balanced, since both ends sit on 0) available for extra pieces - so the earliest cut can never produce fewer pieces.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              pointers: [{ name: "ch", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "pieces", value: "0" },
                { name: "balance", value: "0" },
              ],
            },
          ],
        },
        {
          title: "R: 0 − 1 = −1",
          body:
            "Compute first: `0 - 1 = -1`. The balance is not 0, so there is no cut yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "vars", items: [{ name: "pieces", value: "0" }, { name: "balance", value: "−1" }] },
          ],
        },
        {
          title: "L: −1 + 1 = 0 → cut",
          body:
            "`-1 + 1 = 0`: the piece `RL` is balanced. The check passes, so `pieces = 0 + 1 = 1` and the next piece starts from balance 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "−1", op: "+", right: "1", result: "0", verdict: "match", verdictText: "cut here" },
            { kind: "vars", items: [{ name: "pieces", value: "1", state: "found" }, { name: "balance", value: "0" }] },
          ],
        },
        {
          title: "RR: 0 + 1 + 1 = 2",
          body:
            "The next piece starts: `0 + 1 = 1`, then `1 + 1 = 2`. No zero, so no cut.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              states: { 0: "found", 1: "found", 2: "active", 3: "compare" },
              pointers: [{ name: "ch", index: 3 }],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "pieces", value: "1" }, { name: "balance", value: "2" }] },
          ],
        },
        {
          title: "LL: 2 − 1 − 1 = 0 → cut",
          body:
            "`2 - 1 = 1`, `1 - 1 = 0` → cut. `pieces = 1 + 1 = 2`, and the second piece is `RRLL`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              states: { 0: "found", 1: "found", 2: "visited", 3: "visited", 4: "active", 5: "compare" },
              pointers: [{ name: "ch", index: 5 }],
              window: { from: 2, to: 5 },
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "cut here" },
            { kind: "vars", items: [{ name: "pieces", value: "2", state: "found" }, { name: "balance", value: "0" }] },
          ],
        },
        {
          title: "RL: back to 0 → cut",
          body:
            "`0 + 1 = 1`, `1 - 1 = 0` → cut: `pieces = 2 + 1 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "active", 7: "compare" },
              pointers: [{ name: "ch", index: 7 }],
              window: { from: 6, to: 7 },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "cut here" },
            { kind: "vars", items: [{ name: "pieces", value: "3", state: "found" }, { name: "balance", value: "0" }] },
          ],
        },
        {
          title: "Last RL: back to 0 → cut",
          body:
            "`0 + 1 = 1`, `1 - 1 = 0` → cut: `pieces = 3 + 1 = 4`. The string ends exactly on a cut - guaranteed, because `s` itself is balanced.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["R", "L", "R", "R", "L", "L", "R", "L", "R", "L"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "active", 9: "compare" },
              pointers: [{ name: "ch", index: 9 }],
              window: { from: 8, to: 9 },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "cut here" },
            { kind: "vars", items: [{ name: "pieces", value: "4", state: "found" }, { name: "balance", value: "0" }] },
          ],
        },
        {
          title: "Return pieces = 4",
          body:
            "One left-to-right pass, one counter, no storage: O(n) time and O(1) space. The cut positions are the same zeros we found before - we just never wrote them down.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
