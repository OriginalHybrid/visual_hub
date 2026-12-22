import type { Lesson } from "../../lib/types";

const seq = ["(", "(", ")", "(", ")", ")"];

export const maxNestingDepthTwoParens: Lesson = {
  question: 1111,
  statement:
    "A valid parentheses string (VPS) is made of `(` and `)` where every prefix has at least as many `(` as `)` and the totals are equal. Given a VPS `seq`, split its characters into two subsequences `A` and `B` that are both valid parentheses strings. The depth of a VPS is the maximum number of unmatched `(` at any point. Return an array `answer` where `answer[i] = 0` if `seq[i]` goes to `A` and `1` if it goes to `B`, minimizing `max(depth(A), depth(B))`.",
  example: {
    input: 'seq = "(()())"',
    output: "[0, 1, 1, 1, 1, 0]",
    explanation:
      'A gets indices 0 and 5: "()" with depth 1. B gets indices 1-4: "()()" with depth 1. The original string has depth 2, so no split can do better than 1. Any valid split with max depth 1 is accepted.',
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "try-every-mask",
      name: "Try every split",
      tagline: "Enumerate all 2^n assignments and keep the valid one whose deeper half is shallowest.",
      time: "O(2^n · n)",
      space: "O(n)",
      pseudocode: [
        "best, best_depth = 0, n",
        "for mask in 0 .. 2^n - 1:",
        "    A = seq chars where bit i of mask is 0",
        "    B = seq chars where bit i of mask is 1",
        "    da, db = depth(A), depth(B)      # None if invalid",
        "    if both valid and max(da, db) < best_depth:",
        "        best, best_depth = mask, max(da, db)",
        "return bits of best",
      ],
      code: `def stats(s):
    d, peak = 0, 0
    for c in s:
        d += 1 if c == "(" else -1
        if d < 0:
            return None            # invalid prefix
        peak = max(peak, d)
    return peak if d == 0 else None

def max_depth_after_split(seq):
    n = len(seq)
    best, best_depth = 0, n
    for mask in range(1 << n):
        a = [seq[i] for i in range(n) if not (mask >> i) & 1]
        b = [seq[i] for i in range(n) if (mask >> i) & 1]
        da, db = stats(a), stats(b)
        if da is not None and db is not None and max(da, db) < best_depth:
            best, best_depth = mask, max(da, db)
    return [(best >> i) & 1 for i in range(n)]`,
      steps: [
        {
          title: "64 masks, one best split",
          body:
            "Every split is a bitmask over the six positions: bit `i = 0` sends `seq[i]` to `A`, bit `i = 1` sends it to `B`. With `n = 6` there are `2^6 = 64` masks.\n\n`best_depth` starts at `n = 6` - any valid split will beat that. `stats(s)` walks a string and returns its peak depth, or `None` as soon as a prefix closes more than it opened.",
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            { kind: "array", label: "seq", chars: true, values: seq },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "masks", value: "2^6 = 64" },
                { name: "best", value: "0" },
                { name: "best_depth", value: "6" },
              ],
            },
          ],
        },
        {
          title: "mask = 0: walk A = (()())",
          body:
            "Mask 0 puts every character in `A`, so `A = \"(()())\"` and `B = \"\"`. Walking A, the running depth after each character is 1, 2, 1, 2, 1, 0 - the peak is 2 and the final depth is 0.\n\nSo `da = 2`. The empty B has `db = 0`.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "A = (()())",
              chars: true,
              values: seq,
              states: { 1: "active", 3: "active" },
            },
            {
              kind: "bars",
              label: "depth after each char of A",
              values: [1, 2, 1, 2, 1, 0],
              states: { 1: "compare" },
              caption: "the two peaks reach 2",
            },
            { kind: "vars", items: [{ name: "da", value: "2" }, { name: "db", value: "0" }] },
          ],
        },
        {
          title: "2 < 6 → mask 0 is best so far",
          body:
            "Take the worse half: `max(2, 0) = 2`. Compare it with `best_depth = 6`: `2 < 6` is True, so mask 0 becomes the best split and `best_depth` shrinks to 2.\n\nFrom now on a split must be strictly better than 2 to replace it.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "6",
              result: "True",
              verdict: "too-small",
              verdictText: "beats best_depth → keep mask 0",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0", state: "new" },
                { name: "best_depth", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask = 1: A = ()()) is invalid",
          body:
            "Mask 1 sends only index 0 to B: `B = \"(\"` and `A = \"()())\"` (indices 1-5). Walking A gives 1, 0, 1, 0 - then the last `)` would drop the depth to -1.\n\nA prefix closed more than it opened, so `stats` returns `None` and this mask is rejected before any depth comparison.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "A = ()())",
              chars: true,
              values: ["(", ")", "(", ")", ")"],
              states: { 4: "out" },
            },
            { kind: "array", label: "B = (", chars: true, values: ["("] },
            {
              kind: "vars",
              items: [
                { name: "da", value: "None", state: "muted" },
                { name: "db", value: "1" },
                { name: "verdict", value: "invalid prefix", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mask = 6: A = (()), B = ()",
          body:
            "Bits 1 and 2 are set, so indices 1 and 2 go to B. Now `A = \"(())\"`: depths 1, 2, 1, 0 → `da = 2`. And `B = \"()\"`: depths 1, 0 → `db = 1`.\n\nThe deeper half has depth `max(2, 1) = 2`.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "A = (())",
              chars: true,
              values: ["(", "(", ")", ")"],
              states: { 1: "active" },
            },
            { kind: "array", label: "B = ()", chars: true, values: ["(", ")"] },
            {
              kind: "vars",
              items: [
                { name: "da", value: "2" },
                { name: "db", value: "1" },
                { name: "max(da, db)", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "2 < 2 is False → discard",
          body:
            "Compare with the record: `2 < 2` is False. Mask 6 is valid, but it is not better than mask 0, so `best_depth` stays 2 and `best` stays 0.\n\nThe strict `<` is what makes a tie keep the earlier mask.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "2",
              result: "False",
              verdictText: "not smaller → no update",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "best_depth", value: "2" },
              ],
            },
          ],
        },
        {
          title: "mask = 17: A = ()(), B = ()",
          body:
            "Every mask from 7 to 16 fails the validity check, so 17 is the next candidate. It sets bits 0 and 4, so B takes indices 0 and 4: `B = \"()\"` with `db = 1`. A takes the rest: `A = \"()()\"` with `da = 1`.\n\nNow the worse half is only `max(1, 1) = 1`.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "A = ()()",
              chars: true,
              values: ["(", ")", "(", ")"],
            },
            { kind: "array", label: "B = ()", chars: true, values: ["(", ")"] },
            {
              kind: "vars",
              items: [
                { name: "da", value: "1" },
                { name: "db", value: "1" },
                { name: "max(da, db)", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "1 < 2 → mask 17 wins",
          body:
            "`1 < 2` is True, so update: `best = 17` and `best_depth = 1`. No valid split can go below 1, because the original string has depth 2 and one of the halves must carry at least `ceil(2/2) = 1`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "too-small",
              verdictText: "new record → best = 17",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "17", state: "found" },
                { name: "best_depth", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the bits of mask 17",
          body:
            "Mask 17 is `010001` from bit 5 down to bit 0 - or `[1, 0, 0, 0, 1, 0]` in index order. `A = \"()()\"` and `B = \"()\"`, both depth 1.\n\nBrute force is correct but exponential: 64 masks here, `2^n` in general.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "found", 4: "found" },
              caption: "green cells belong to B",
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 0, 0, 0, 1, 0]",
              sub: 'A = "()()" · B = "()" · max depth 1',
            },
          ],
        },
      ],
    },
    {
      id: "balance-depths",
      name: "Balance the depths",
      tagline: "Open into the shallower half, close from the deeper one - both halves stay level.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "depth_a = depth_b = 0",
        "for i, ch in enumerate(seq):",
        "    if ch == '(':",
        "        go_a = depth_a <= depth_b",
        "    else:",
        "        go_a = depth_a > depth_b",
        "    if go_a: depth_a += ±1; answer[i] = 0",
        "    else:    depth_b += ±1; answer[i] = 1",
        "return answer",
      ],
      code: `def max_depth_after_split(seq):
    depth_a = depth_b = 0
    answer = [0] * len(seq)
    for i, ch in enumerate(seq):
        if ch == "(":
            go_a = depth_a <= depth_b
        else:
            go_a = depth_a > depth_b
        if go_a:
            depth_a += 1 if ch == "(" else -1
        else:
            depth_b += 1 if ch == "(" else -1
            answer[i] = 1
    return answer`,
      steps: [
        {
          title: "Keep both halves level",
          body:
            "Never let one half get deeper than it must. On an opening `(` give it to the shallower half; on a closing `)` take it from the deeper half. Ties go to A when opening and to B when closing.\n\n`depth_a` and `depth_b` track the current nesting of each half, and `answer` starts as all zeros.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "seq", chars: true, values: seq, pointers: [{ name: "i", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "depth_a", value: "0" },
                { name: "depth_b", value: "0" },
                { name: "answer", value: "[0, 0, 0, 0, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "i = 0 '(' : 0 <= 0 → A",
          body:
            "For an opener we compare the two depths: `0 <= 0` is True, so `go_a` is True. Index 0 goes to A and `depth_a` grows to 1.\n\nThe bit stays 0 because A is the default.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "<=", right: "0", result: "True", verdict: "match", verdictText: "go_a → assign to A" },
            { kind: "vars", items: [{ name: "depth_a", value: "1" }, { name: "depth_b", value: "0" }] },
          ],
        },
        {
          title: "i = 1 '(' : 1 <= 0 → B",
          body:
            "`1 <= 0` is False, so the opener cannot go to A. It opens in B instead: `depth_b` becomes 1.\n\nNow both halves are at depth 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "<=", right: "0", result: "False", verdictText: "not shallower → assign to B" },
            { kind: "vars", items: [{ name: "depth_a", value: "1" }, { name: "depth_b", value: "1" }] },
          ],
        },
        {
          title: "i = 2 ')' : 1 > 1 → B",
          body:
            "For a closer we compare the other way: `1 > 1` is False, so A is not deeper. B closes its own `(`: `depth_b` drops back to 0.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "found", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "1", op: ">", right: "1", result: "False", verdictText: "A is not deeper → assign to B" },
            { kind: "vars", items: [{ name: "depth_a", value: "1" }, { name: "depth_b", value: "0" }] },
          ],
        },
        {
          title: "i = 3 '(' : 1 <= 0 → B",
          body:
            "A is deeper than B (`1 <= 0` False), so this opener refills B: `depth_b` returns to 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "found", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "1", op: "<=", right: "0", result: "False", verdictText: "go_a is False → assign to B" },
            { kind: "vars", items: [{ name: "depth_a", value: "1" }, { name: "depth_b", value: "1" }] },
          ],
        },
        {
          title: "i = 4 ')' : 1 > 1 → B",
          body:
            "Again `1 > 1` is False, so B closes: `depth_b` drops to 0. A still holds its single `(`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "1", op: ">", right: "1", result: "False", verdictText: "tie → assign to B" },
            { kind: "vars", items: [{ name: "depth_a", value: "1" }, { name: "depth_b", value: "0" }] },
          ],
        },
        {
          title: "i = 5 ')' : 1 > 0 → A",
          body:
            "Now A really is deeper: `1 > 0` is True. The last `)` closes A's opener and `depth_a` returns to 0.\n\nBoth halves end balanced at 0.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "1", op: ">", right: "0", result: "True", verdict: "match", verdictText: "go_a → assign to A" },
            { kind: "vars", items: [{ name: "depth_a", value: "0" }, { name: "depth_b", value: "0" }] },
          ],
        },
        {
          title: "Answer: [0, 1, 1, 1, 1, 0]",
          body:
            "A collected indices 0 and 5 → `\"()\"`; B collected 1-4 → `\"()()\"`. Both have depth 1, which is optimal: the original depth 2 forces one half to reach at least 1.\n\nGreedy keeps the two depths within 1 of each other at all times, so no half ever exceeds `ceil(d/2)`.",
          pseudoLine: 9,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Why balancing is optimal",
            text: "If one half had depth k, the other could be shallower, but the sum of the two local depths at any moment equals the global depth. Keeping them balanced minimizes the maximum.",
          },
          visual: [
            { kind: "array", label: "A", chars: true, values: ["(", ")"], states: { 0: "found", 1: "found" } },
            { kind: "array", label: "B", chars: true, values: ["(", ")", "(", ")"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" } },
            { kind: "answer", label: "return", value: "[0, 1, 1, 1, 1, 0]", sub: "max(depth(A), depth(B)) = 1" },
          ],
        },
      ],
    },
    {
      id: "depth-parity",
      name: "Depth parity",
      tagline: "Send every other nesting level to each half with one xor - a one-liner with O(1) extra space.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "answer = []",
        "for i, ch in enumerate(seq):",
        "    index_bit = i & 1",
        "    open_bit = 1 if ch == '(' else 0",
        "    answer.append(index_bit ^ open_bit)",
        "return answer",
      ],
      code: `def max_depth_after_split(seq):
    answer = []
    for i, ch in enumerate(seq):
        half = (i & 1) ^ (ch == "(")
        answer.append(half)
    return answer`,
      steps: [
        {
          title: "Depth parity in disguise",
          body:
            "In a valid parentheses string the depth after index `i` always has the same parity as `i + 1` - each character changes the depth by exactly 1. So `(i & 1) ^ (ch == '(')` is 1 exactly when the pair's nesting level is odd.\n\nOdd levels go to B, even levels to A. Each half then receives every other nesting level, so its depth is at most `ceil(d/2)` - provably optimal.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "seq", chars: true, values: seq, pointers: [{ name: "i", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "answer", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "i = 0 '(' : 0 ^ 1 = 1 → B",
          body:
            "Two bits are xored: `i & 1 = 0` and `ch == '(' = 1`. Compute `0 ^ 1 = 1`, so index 0 joins B.\n\nThe xor is 1 because the depth after this `(` is odd.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1", verdictText: "odd depth → B" },
            { kind: "array", label: "answer", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1 '(' : 1 ^ 1 = 0 → A",
          body:
            "`i & 1 = 1` and the character is again `(`, so `1 ^ 1 = 0`. Index 1 joins A.\n\nThe two openers are now split across the halves.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "^", right: "1", result: "0", verdictText: "even depth → A" },
            { kind: "array", label: "answer", values: [1, 0], states: { 1: "active" } },
          ],
        },
        {
          title: "i = 2 ')' : 0 ^ 0 = 0 → A",
          body:
            "For a closer `ch == '('` is 0, so `0 ^ 0 = 0`. Index 2 joins A - exactly the half that holds its matching opener at index 1.\n\nA closer must always land in the same half as the `(` it closes, otherwise that half would become invalid.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "pair", tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "^", right: "0", result: "0", verdictText: "even depth → A" },
            { kind: "array", label: "answer", values: [1, 0, 0], states: { 2: "active" } },
          ],
        },
        {
          title: "i = 3 '(' : 1 ^ 1 = 0 → A",
          body:
            "An opener again: `i & 1 = 1` and `ch == '(' = 1`, so `1 ^ 1 = 0`. Index 3 joins A.\n\nA new pair starts here and its closer will also land in A.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "1", op: "^", right: "1", result: "0", verdictText: "even depth → A" },
            { kind: "array", label: "answer", values: [1, 0, 0, 0], states: { 3: "active" } },
          ],
        },
        {
          title: "i = 4 ')' : 0 ^ 0 = 0 → A",
          body:
            "`0 ^ 0 = 0`, so index 4 joins A and closes the `(` at index 3. Both ends of that pair stay in A.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 3, to: 4, label: "pair", tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "^", right: "0", result: "0", verdictText: "even depth → A" },
            { kind: "array", label: "answer", values: [1, 0, 0, 0, 0], states: { 4: "active" } },
          ],
        },
        {
          title: "i = 5 ')' : 1 ^ 0 = 1 → B",
          body:
            "The last closer: `1 ^ 0 = 1`. Index 5 joins B and closes the `(` at index 0 - the outermost pair, which was B too.\n\nAll six positions are assigned.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: seq,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              connectors: [{ from: 0, to: 5, label: "pair", tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "^", right: "0", result: "1", verdictText: "odd depth → B" },
            { kind: "array", label: "answer", values: [1, 0, 0, 0, 0, 1], states: { 5: "active" } },
          ],
        },
        {
          title: "Both halves have depth 1",
          body:
            "A = indices 1, 2, 3, 4 → `\"()()\"` with depth 1. B = indices 0, 5 → `\"()\"` with depth 1.\n\nThe judge accepts any valid split - this one differs from the example's `[0, 1, 1, 1, 1, 0]` but is equally optimal.",
          pseudoLine: 6,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why the xor works",
            text: "An opener is assigned by the depth it reaches, a closer by the depth it leaves - both ends of a pair see the same depth, so they always get the same bit and each half stays valid.",
          },
          visual: [
            { kind: "array", label: "A", chars: true, values: ["(", ")", "(", ")"], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "array", label: "B", chars: true, values: ["(", ")"], states: { 0: "visited", 1: "visited" } },
            { kind: "answer", label: "return", value: "[1, 0, 0, 0, 0, 1]", sub: "max(depth(A), depth(B)) = 1" },
          ],
        },
      ],
    },
  ],
};
