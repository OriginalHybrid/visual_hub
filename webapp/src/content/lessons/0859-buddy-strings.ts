import type { Lesson } from "../../lib/types";

export const buddyStrings: Lesson = {
  question: 859,
  statement:
    "Given two strings `s` and `goal`, return `true` if you can swap two letters in `s` - at two distinct positions - so that the result equals `goal`.",
  example: {
    input: 's = "ab", goal = "ba"',
    output: "true",
    explanation: 'Swap positions 0 and 1 of "ab": the result is "ba", which equals goal.',
  },
  tags: ["String", "Hash Table"],
  approaches: [
    {
      id: "try-every-swap",
      name: "Try every swap",
      tagline: "Swap each pair of positions and compare the result with goal.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "if len(s) != len(goal): return False",
        "for i in range(n):",
        "    for j in range(i+1, n):",
        "        t = swap(s, i, j)",
        "        if t == goal: return True",
        "return False",
      ],
      code: `def buddy_strings(s, goal):
    if len(s) != len(goal):
        return False
    n = len(s)
    for i in range(n):
        for j in range(i + 1, n):
            t = list(s)
            t[i], t[j] = t[j], t[i]
            if ''.join(t) == goal:
                return True
    return False`,
      steps: [
        {
          title: "Lengths must match",
          body:
            "A swap never changes the length, so if `len(s) != len(goal)` we can stop immediately.\n\nHere both are 2, so the guard passes and we start trying pairs.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(s)", value: "2" },
                { name: "len(goal)", value: "2" },
                { name: "pairs to try", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Swap the pair (0, 1)",
          body:
            "The only pair in a length-2 string is `(0, 1)`. Copy `s` into a list and swap the two letters: `a` and `b` trade places, giving `ba`.\n\nWe build the candidate first - the comparison comes next.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b"],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: '"ba"', state: "new" },
                { name: "goal", value: '"ba"' },
              ],
            },
          ],
        },
        {
          title: "Compare: ba == ba",
          body:
            "Now compare the candidate with `goal`: `\"ba\"` equals `\"ba\"`.\n\nA match means this swap is the answer.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: '"ba"',
              op: "==",
              right: '"ba"',
              result: "True",
              verdict: "match",
              verdictText: "the swap produces goal",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The swap works, so return `True` without trying any other pair.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "swap positions 0 and 1" }],
        },
        {
          title: "Edge case: s already equals goal",
          body:
            "Every swap must exchange two distinct positions, so `ab` can only become `ba`. For `s = goal = \"ab\"` no swap matches and the loop returns `False`.\n\nBut when a letter repeats, swapping its two copies changes nothing: `aa` stays `aa`, so `s = goal = \"aa\"` returns `True`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: 's = goal = "ab"',
              chars: true,
              values: ["a", "b"],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "swap → ba ≠ ab", tone: "muted" }],
            },
            {
              kind: "array",
              label: 's = goal = "aa"',
              chars: true,
              values: ["a", "a"],
              states: { 0: "found", 1: "found" },
              connectors: [{ from: 0, to: 1, label: "swap → aa = aa", tone: "mint" }],
            },
          ],
        },
        {
          title: "Answer for the example: True",
          body:
            "For `s = \"ab\", goal = \"ba\"` the first swap already matches, so the answer is `True`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "O(n³) time · O(n) space" }],
        },
      ],
    },
    {
      id: "diff-pairs",
      name: "Collect mismatched pairs",
      tagline: "Walk both strings once, keep at most two differing pairs, then check they are reverses.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "diff = []",
        "for a, b in zip(s, goal):",
        "    if a != b: diff.append((a, b))",
        "    if len(diff) > 2: return False",
        "if diff is empty: return len(set(s)) < len(s)",
        "return len(diff) == 2 and diff[0] == diff[1][::-1]",
      ],
      code: `def buddy_strings(s, goal):
    if len(s) != len(goal):
        return False
    diff = []
    for a, b in zip(s, goal):
        if a != b:
            diff.append((a, b))
            if len(diff) > 2:
                return False
    if not diff:
        return len(set(s)) < len(s)
    return len(diff) == 2 and diff[0] == diff[1][::-1]`,
      steps: [
        {
          title: "Start with diff = []",
          body:
            "Walk both strings together, position by position. Whenever the letters differ, remember the pair `(s[i], goal[i])`.\n\nAt the start nothing is remembered.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b"],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["b", "a"],
            },
            { kind: "hash", label: "diff", entries: [], emptyHint: "no mismatches yet" },
          ],
        },
        {
          title: "Position 0: a vs b",
          body:
            "`a != b`, so append `(a, b)`. The list has 1 entry - still at most 2, so keep going.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["b", "a"],
              states: { 0: "compare" },
            },
            { kind: "hash", label: "diff", entries: [{ key: "0", value: "(a, b)", state: "new" }] },
          ],
        },
        {
          title: "Position 1: b vs a",
          body:
            "`b != a`, so append `(b, a)`. Now `len(diff) = 2`, which is not greater than 2, so the early exit does not trigger.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["b", "a"],
              states: { 0: "visited", 1: "compare" },
            },
            {
              kind: "hash",
              label: "diff",
              entries: [
                { key: "0", value: "(a, b)" },
                { key: "1", value: "(b, a)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Loop ends: diff is not empty",
          body:
            "There is no third position. Since `diff` is non-empty, the duplicate-letter branch is skipped.\n\n(If `diff` were empty, `s` would equal `goal` and we would need a repeated letter: `len(set(s)) < len(s)`.)",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "diff",
              entries: [
                { key: "0", value: "(a, b)" },
                { key: "1", value: "(b, a)" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(diff)", value: "2" },
                { name: "is empty?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Reverse the second pair: (a, b)",
          body:
            "The only possible swap exchanges `diff[0]` with `diff[1]`. It works exactly when `diff[0] == diff[1][::-1]`: reversing `(b, a)` gives `(a, b)`, which equals the first pair.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "diff",
              entries: [
                { key: "0", value: "(a, b)", state: "found" },
                { key: "1", value: "(b, a)", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "(a, b)",
              op: "==",
              right: "(a, b)",
              result: "True",
              verdict: "match",
              verdictText: "the pairs are reverses",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Both conditions hold - two mismatches that cross-match - so the function returns `True`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "one pass · O(1) extra for the capped list" }],
        },
      ],
    },
    {
      id: "mismatch-positions",
      name: "Two mismatch positions",
      tagline: "Record only the indices where the strings differ, then test the implied swap directly.",
      time: "O(n)",
      space: "O(n) (only the mismatch list)",
      pseudocode: [
        "bad = [i for i in range(n) if s[i] != goal[i]]",
        "if len(bad) == 2:",
        "    i, j = bad",
        "    return s[i] == goal[j] and s[j] == goal[i]",
        "if len(bad) == 0:",
        "    return len(set(s)) < len(s)",
        "return False",
      ],
      code: `def buddy_strings(s, goal):
    if len(s) != len(goal):
        return False
    bad = [i for i in range(len(s)) if s[i] != goal[i]]
    if len(bad) == 2:
        i, j = bad
        return s[i] == goal[j] and s[j] == goal[i]
    if len(bad) == 0:
        return len(set(s)) < len(s)
    return False`,
      steps: [
        {
          title: "Scan position 0: a vs b",
          body:
            "Build the list of mismatch positions. Index 0 differs (`a` against `b`), so `bad = [0]`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["b", "a"],
              states: { 0: "compare" },
            },
            { kind: "vars", items: [{ name: "bad", value: "[0]", state: "new" }] },
          ],
        },
        {
          title: "Scan position 1: b vs a",
          body:
            "Index 1 differs too (`b` against `a`), so `bad = [0, 1]`. No more positions to scan.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["b", "a"],
              states: { 0: "visited", 1: "compare" },
            },
            { kind: "vars", items: [{ name: "bad", value: "[0, 1]", state: "new" }] },
          ],
        },
        {
          title: "len(bad) = 2 → i = 0, j = 1",
          body:
            "Exactly two mismatches means one swap could fix both - but only if the letters cross-match.\n\nCompute the length first: `2 == 2` enters the branch.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "len(bad)",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "enter the two-mismatch branch",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "1" },
              ],
            },
          ],
        },
        {
          title: "s[0] == goal[1]: a == a",
          body:
            "The letter at `i` must equal `goal` at `j`: `s[0] = a` and `goal[1] = a`.\n\nThat is `True` - but both directions must hold.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["b", "a"],
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "s[0] = a",
              op: "==",
              right: "goal[1] = a",
              result: "True",
              verdict: "match",
            },
          ],
        },
        {
          title: "s[1] == goal[0]: b == b",
          body:
            "And the other direction: `s[1] = b` against `goal[0] = b` - also `True`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b"],
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["b", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "s[1] = b",
              op: "==",
              right: "goal[0] = b",
              result: "True",
              verdict: "match",
            },
          ],
        },
        {
          title: "When nothing mismatches",
          body:
            "If `bad` were empty the strings are already equal, and a swap can only help when some letter repeats: `len(set(s)) < len(s)`.\n\n`\"ab\"` has two distinct letters, so it would return `False`; `\"aa\"` has one, so it would return `True`. Here `bad` has two entries, so the swap branch is the one that runs.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: 's = goal = "ab"',
              chars: true,
              values: ["a", "b"],
              states: { 0: "muted", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "set(s)", value: '{a, b}', state: "muted" },
                { name: "2 < 2", value: "False" },
              ],
            },
            {
              kind: "array",
              label: 's = goal = "aa"',
              chars: true,
              values: ["a", "a"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "set(s)", value: "{a}", state: "found" },
                { name: "1 < 2", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Both true → return True",
          body:
            "`True and True` is `True`, so swapping positions 0 and 1 turns `s` into `goal`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "True",
              op: "and",
              right: "True",
              result: "True",
              verdict: "match",
            },
            { kind: "answer", label: "return", value: "True", sub: "cross-matching mismatches" },
          ],
        },
      ],
    },
  ],
};
