import type { Lesson } from "../../lib/types";

export const cardFlippingGame: Lesson = {
  question: 822,
  statement:
    "Card `i` shows `fronts[i]` on the front and `backs[i]` on the back, and you may flip any set of cards. Return the smallest integer that can be made to appear on no front after flipping, or `0` if no integer can.",
  example: {
    input: "fronts = [1,2,4,4,7], backs = [1,3,4,1,3]",
    output: "2",
    explanation:
      "1 and 4 are on both sides of cards 0 and 2, so they can never be hidden. 2 only sits on the front of card 1, whose back is 3 - flip that card and 2 disappears.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "check-every-number",
      name: "Check every number",
      tagline: "Try each number that appears, against every card, until one survives.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "candidates = sorted(set(fronts + backs))",
        "for x in candidates:",
        "    ok = True",
        "    for each card (f, b):",
        "        if f == x and b == x: ok = False; break",
        "    if ok: return x",
        "return 0",
      ],
      code: `def flipgame(fronts, backs):
    for x in sorted(set(fronts + backs)):
        ok = True
        for f, b in zip(fronts, backs):
            if f == x and b == x:
                ok = False
                break
        if ok:
            return x
    return 0`,
      steps: [
        {
          title: "Candidates: every visible number",
          body:
            "Only a number that appears on some side can ever be the answer. Collect both arrays, deduplicate and sort ascending - the first candidate that can be hidden is automatically the smallest.\n\n`[1,2,4,4,7] + [1,3,4,1,3]` → `{1, 2, 3, 4, 7}` → `[1, 2, 3, 4, 7]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "cards",
              rows: [[1, 1], [2, 3], [4, 4], [4, 1], [7, 3]],
              caption: "each row is one card: front | back",
            },
            { kind: "array", label: "candidates", values: [1, 2, 3, 4, 7] },
          ],
        },
        {
          title: "x = 1: card 0 shows 1 | 1",
          body:
            "Test `x = 1` against every card. Card 0 has 1 on the front **and** the back, so whichever side we choose, a 1 is showing. Compare the two sides first: `1 = 1`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "cards",
              rows: [[1, 1], [2, 3], [4, 4], [4, 1], [7, 3]],
              states: { "0,0": "active", "0,1": "active" },
              caption: "each row is one card: front | back",
            },
            { kind: "calc", left: "1", op: "=", right: "1", result: "True", verdict: "match", verdictText: "both sides show 1" },
          ],
        },
        {
          title: "1 can never be hidden",
          body:
            "The comparison was equal, so `ok = False` and we break out of the card loop. `1` is eliminated - no flipping strategy can remove it.\n\nMove on to the next candidate, 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "cards",
              rows: [[1, 1], [2, 3], [4, 4], [4, 1], [7, 3]],
              states: { "0,0": "out", "0,1": "out" },
              caption: "each row is one card: front | back",
            },
            { kind: "array", label: "candidates", values: [1, 2, 3, 4, 7], states: { 0: "out", 1: "active" }, pointers: [{ name: "x", index: 1 }] },
          ],
        },
        {
          title: "x = 2: card 1 is 2 | 3",
          body:
            "Now `x = 2`. Card 1 shows 2 on one side and 3 on the other - not both - so flipping card 1 to show 3 hides the 2. Compare: `2 = 3` is False.\n\nThe other cards do not contain 2 at all, so none of them can block it either.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "cards",
              rows: [[1, 1], [2, 3], [4, 4], [4, 1], [7, 3]],
              states: { "1,0": "active", "1,1": "compare" },
              caption: "each row is one card: front | back",
            },
            { kind: "calc", left: "2", op: "=", right: "3", result: "False" },
          ],
        },
        {
          title: "No card blocks 2 → return it",
          body:
            "Every card passes: no card has 2 on both sides. Because candidates are sorted, the first survivor is the smallest possible answer: `2`.\n\nIf all candidates were eliminated the loop would end and return `0`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "cards",
              rows: [[1, 1], [2, 3], [4, 4], [4, 1], [7, 3]],
              states: { "1,0": "found", "1,1": "found" },
              caption: "each row is one card: front | back",
            },
            { kind: "array", label: "candidates", values: [1, 2, 3, 4, 7], states: { 0: "out", 1: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "stuck-set",
      name: "Stuck numbers",
      tagline: "A number is impossible exactly when one card shows it twice - mark those, then take the smallest survivor.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "same = set()",
        "for each card (f, b):",
        "    if f == b:",
        "        same.add(f)",
        "best = infinity",
        "for x in fronts + backs:",
        "    if x not in same:",
        "        best = min(best, x)",
        "return best if best < infinity else 0",
      ],
      code: `def flipgame(fronts, backs):
    same = set()
    for f, b in zip(fronts, backs):
        if f == b:
            same.add(f)
    best = float("inf")
    for x in fronts + backs:
        if x not in same:
            best = min(best, x)
    return best if best < float("inf") else 0`,
      steps: [
        {
          title: "The only numbers that can be stuck",
          body:
            "Flipping card `i` just swaps its two sides. If `x` appears on **one** side of a card, choose the other side; if it appears on **both**, no flip helps.\n\nSo `x` is impossible exactly when some card shows `x` twice. Collect those numbers in a set `same` - nothing else can ever block a number.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "cards",
              rows: [[1, 1], [2, 3], [4, 4], [4, 1], [7, 3]],
              caption: "each row is one card: front | back",
            },
            { kind: "hash", label: "same", entries: [], emptyHint: "no stuck numbers yet" },
          ],
        },
        {
          title: "Card 0: compare 1 and 1",
          body:
            "Walk the cards and compare their two sides. Card 0 is `1 | 1`: `1 = 1` → True.\n\nThis comparison is the whole decision - only an equal pair can be stuck.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "cards",
              rows: [[1, 1], [2, 3], [4, 4], [4, 1], [7, 3]],
              states: { "0,0": "active", "0,1": "active" },
              caption: "each row is one card: front | back",
            },
            { kind: "calc", left: "1", op: "=", right: "1", result: "True", verdict: "match" },
          ],
        },
        {
          title: "1 is stuck → add it to same",
          body:
            "The sides are equal, so `same.add(1)`. Whatever we do with card 0, a 1 is showing - so 1 can never be the answer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "cards",
              rows: [[1, 1], [2, 3], [4, 4], [4, 1], [7, 3]],
              states: { "0,0": "out", "0,1": "out" },
              caption: "each row is one card: front | back",
            },
            { kind: "hash", label: "same", entries: [{ key: "1", value: "stuck", state: "new" }] },
          ],
        },
        {
          title: "Card 1: 2 and 3 differ",
          body:
            "Card 1 is `2 | 3`: `2 = 3` → False, nothing is added. Both 2 and 3 stay possible.\n\nCards 3 and 4 (`4 | 1`, `7 | 3`) also differ - only card 2 (`4 | 4`) marks another number.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "cards",
              rows: [[1, 1], [2, 3], [4, 4], [4, 1], [7, 3]],
              states: { "1,0": "compare", "1,1": "compare" },
              caption: "each row is one card: front | back",
            },
            { kind: "calc", left: "2", op: "=", right: "3", result: "False" },
          ],
        },
        {
          title: "Card 2: 4 = 4 → same = {1, 4}",
          body:
            "After the full walk `same = {1, 4}` - the two numbers guaranteed to be showing on some card no matter how we flip.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "cards",
              rows: [[1, 1], [2, 3], [4, 4], [4, 1], [7, 3]],
              states: { "2,0": "out", "2,1": "out" },
              caption: "each row is one card: front | back",
            },
            {
              kind: "hash",
              label: "same",
              entries: [
                { key: "1", value: "stuck" },
                { key: "4", value: "stuck", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Scan every side for the smallest survivor",
          body:
            "Read all ten side values in order and keep the minimum that is not in `same`:\n\n`1` skip · `2` → best = 2 · `4` skip · `7` → min(2,7) = 2 · `1` skip · `3` → min(2,3) = 2 · ...\n\nThe smallest survivor is 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "fronts + backs",
              values: [1, 2, 4, 4, 7, 1, 3, 4, 1, 3],
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "visited", 5: "out", 6: "visited", 7: "out", 8: "out", 9: "visited" },
              caption: "stuck values are greyed out",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "`best = 2 < infinity`, so return `2`. One pass to collect the stuck numbers, one pass to find the minimum - O(n) time.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
