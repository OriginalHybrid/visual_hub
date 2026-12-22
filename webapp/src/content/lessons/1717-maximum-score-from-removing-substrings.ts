import type { Lesson } from "../../lib/types";

export const maximumScoreFromRemovingSubstrings: Lesson = {
  question: 1717,
  statement:
    'You are given a string `s` and two integers `x` and `y`. You may repeatedly remove the substring `"ab"` to gain `x` points or `"ba"` to gain `y` points. Return the maximum points you can gain.',
  example: {
    input: 's = "cdbcbbaaabab", x = 4, y = 5',
    output: "19",
    explanation: 'Remove three "ba" pairs (3 × 5) and one "ab" pair (4): 15 + 4 = 19.',
  },
  tags: ["String", "Stack", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute-force recursion",
      tagline: "Try every legal removal, recurse on the shorter string, keep the best total.",
      time: "O(2ⁿ · n²)",
      space: "O(2ⁿ · n) with memo",
      pseudocode: [
        "def best(t):",
        "    top = 0",
        "    for i in range(len(t) - 1):",
        '        if t[i:i+2] == "ab":',
        "            top = max(top, x + best(rest))",
        '        elif t[i:i+2] == "ba":',
        "            top = max(top, y + best(rest))",
        "    return top",
        "return best(s)",
      ],
      code: `from functools import lru_cache

def maximum_gain(s, x, y):
    @lru_cache(None)
    def best(t):
        top = 0
        for i in range(len(t) - 1):
            pair = t[i:i+2]
            if pair == "ab":
                top = max(top, x + best(t[:i] + t[i+2:]))
            elif pair == "ba":
                top = max(top, y + best(t[:i] + t[i+2:]))
        return top
    return best(s)`,
      steps: [
        {
          title: "Every removal is a branch",
          body:
            "The best score from a string `t` is the maximum over every legal removal: the pair's points plus the best score of the shorter string left behind.\n\nOn our 12-character string four moves are legal right now - two `ba` pairs worth 5 and two `ab` pairs worth 4.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "b", "a", "a", "a", "b", "a", "b"],
              states: { 5: "active", 6: "active", 8: "active", 9: "active", 10: "active", 11: "active" },
              connectors: [
                { from: 5, to: 6, label: '"ba" +5', tone: "mint" },
                { from: 8, to: 9, label: '"ab" +4', tone: "amber" },
                { from: 9, to: 10, label: '"ba" +5', tone: "mint" },
                { from: 10, to: 11, label: '"ab" +4', tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "legal moves",
              entries: [
                { key: "i = 5", value: "ba → +5" },
                { key: "i = 8", value: "ab → +4" },
                { key: "i = 9", value: "ba → +5" },
                { key: "i = 10", value: "ab → +4" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best(cdbcbbaaabab)", args: "top = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Branch: drop ba at 5-6",
          body:
            "Take the first branch: remove the `ba` at indices 5-6. That banks y = 5 points at once, and the string shrinks to cdbcbaabab.\n\nThe recursion is now called on that shorter string - the parent call waits for its result.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["c", "d", "b", "c", "b", "a", "a", "b", "a", "b"],
            },
            { kind: "calc", label: "points this branch", left: "0", op: "+", right: "5", result: "5" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(cdbcbaabab)", args: "top = 0", state: "active" },
                { name: "best(cdbcbbaaabab)", args: "waiting on child", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The child branches too",
          body:
            "Inside cdbcbaabab the scan runs again and finds four new legal moves - removing characters glued new neighbours together.\n\nEach move spawns another call: the recursion tree keeps growing.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["c", "d", "b", "c", "b", "a", "a", "b", "a", "b"],
              states: { 4: "active", 5: "active", 6: "active", 7: "active", 8: "active", 9: "active" },
              connectors: [
                { from: 4, to: 5, label: '"ba" +5', tone: "mint" },
                { from: 6, to: 7, label: '"ab" +4', tone: "amber" },
                { from: 7, to: 8, label: '"ba" +5', tone: "mint" },
                { from: 8, to: 9, label: '"ab" +4', tone: "amber" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(cdbcbaabab)", args: "4 moves", state: "active" },
                { name: "best(cdbcbbaaabab)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "This branch tops out at 19",
          body:
            "When no pair is left the branch returns its total: exploring cdbcbaabab fully yields 14 more points. So this branch is worth 5 + 14 = 19.\n\nThe parent keeps 19 as the best candidate so far.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "branch total",
              left: "5",
              op: "+",
              right: "14",
              result: "19",
              verdict: "match",
              verdictText: "best so far",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(cdbcbaabab)", args: "returns 14", state: "returning" },
                { name: "best(cdbcbbaaabab)", args: "best = 19", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "19", state: "found" }] },
          ],
        },
        {
          title: "Rival branch: ab at 8-9",
          body:
            "Back at the root, try a different first move: remove the `ab` at 8-9, worth x = 4. The remaining string cdbcbbaaab also solves to 14.\n\nThis branch is 4 + 14 = 18 - one point worse, only because the first pair was worth less.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["c", "d", "b", "c", "b", "b", "a", "a", "a", "b"],
            },
            {
              kind: "calc",
              label: "branch total",
              left: "4",
              op: "+",
              right: "14",
              result: "18",
              verdict: "too-small",
              verdictText: "18 < 19 → not the max",
            },
          ],
        },
        {
          title: "Max over all branches",
          body:
            "Every branch is compared and the largest total wins: 19. With 12 characters the tree has far more nodes than the four we looked at - the work explodes exponentially.\n\nThe next approaches avoid the tree entirely.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "branch totals",
              entries: [
                { key: "ba @ 5", value: "19", state: "found" },
                { key: "ba @ 9", value: "19", state: "found" },
                { key: "ab @ 8", value: "18", state: "muted" },
                { key: "ab @ 10", value: "18", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "19", sub: "max over every removal order" },
          ],
        },
      ],
    },
    {
      id: "greedy-simulation",
      name: "Greedy simulation",
      tagline: "Always remove the more valuable pair first, using plain find and slicing.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "score = 0",
        "if y > x:",
        '    first, second, p1, p2 = "ba", "ab", y, x',
        "else:",
        '    first, second, p1, p2 = "ab", "ba", x, y',
        "while first in s:",
        "    i = s.find(first)",
        "    s = s[:i] + s[i+2:]",
        "    score += p1",
        "while second in s:",
        "    i = s.find(second)",
        "    s = s[:i] + s[i+2:]",
        "    score += p2",
        "return score",
      ],
      code: `def maximum_gain(s, x, y):
    score = 0
    if y > x:
        first, second, p1, p2 = "ba", "ab", y, x
    else:
        first, second, p1, p2 = "ab", "ba", x, y
    while first in s:
        i = s.find(first)
        s = s[:i] + s[i + 2:]
        score += p1
    while second in s:
        i = s.find(second)
        s = s[:i] + s[i + 2:]
        score += p2
    return score`,
      steps: [
        {
          title: "Clear the richer pair first",
          body:
            "Since y = 5 > x = 4, every `ba` is worth more than any `ab`: hunt `ba` first, then `ab` on what survives.\n\nThis approach is the literal simulation - `find` locates a pair, slicing deletes it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "b", "a", "a", "a", "b", "a", "b"],
            },
            {
              kind: "calc",
              label: "which pair first?",
              left: "y = 5",
              op: ">",
              right: "x = 4",
              result: "True",
              verdict: "match",
              verdictText: "so ba goes first",
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: '"ba"' },
                { name: "p1", value: "5" },
                { name: "second", value: '"ab"' },
                { name: "p2", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Find the first ba",
          body:
            "Scan left to right for `ba`. Indices 0-4 are checked and fail; at 5-6 we read b then a, so `find` returns 5.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "b", "a", "a", "a", "b", "a", "b"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active", 6: "compare" },
              window: { from: 0, to: 6 },
              connectors: [{ from: 5, to: 6, label: '"ba"', tone: "mint" }],
              caption: "checked up to index 6",
            },
            { kind: "vars", items: [{ name: "i", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Cut it out: +5",
          body:
            "Delete indices 5-6 and bank y = 5: score 0 + 5 = 5. The string becomes cdbcbaabab.\n\nRemoving characters pulls neighbours together - that is why new pairs can appear later.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "a", "a", "b", "a", "b"],
            },
            { kind: "calc", label: "score", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "score", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Next ba: index 4",
          body:
            "Scan the new string: c, d, b, c - then at indices 4-5 we read b then a. `find` returns 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "a", "a", "b", "a", "b"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 5: "compare" },
              window: { from: 0, to: 5 },
              connectors: [{ from: 4, to: 5, label: '"ba"', tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "i", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Cut again: score 10",
          body:
            "Remove indices 4-5: another 5 points, total 5 + 5 = 10. The string is now cdbcabab.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "a", "b", "a", "b"],
            },
            { kind: "calc", label: "score", left: "5", op: "+", right: "5", result: "10" },
            { kind: "vars", items: [{ name: "score", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Again: ba at 5",
          body:
            "In cdbcabab the leftmost `ba` sits at indices 5-6: c, d, b, c, a, then b and a.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "a", "b", "a", "b"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active", 6: "compare" },
              window: { from: 0, to: 6 },
              connectors: [{ from: 5, to: 6, label: '"ba"', tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "i", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Third cut: score 15",
          body:
            "Remove it: 10 + 5 = 15. What is left is cdbcab.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "d", "b", "c", "a", "b"] },
            { kind: "calc", label: "score", left: "10", op: "+", right: "5", result: "15" },
            { kind: "vars", items: [{ name: "score", value: "15", state: "new" }] },
          ],
        },
        {
          title: "No ba left → switch pairs",
          body:
            "`while first in s` fails now: cdbcab has no `ba`. Move to the second loop, which hunts `ab` for x = 4.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "a", "b"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              caption: "no ba anywhere",
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: '"ba"', state: "muted" },
                { name: "second", value: '"ab"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Find the first ab",
          body:
            "Scan for `ab`: c, d, b, c pass by, then at indices 4-5 we read a then b. `find` returns 4.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "a", "b"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 5: "compare" },
              window: { from: 0, to: 5 },
              connectors: [{ from: 4, to: 5, label: '"ab"', tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "i", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Final cut: +4 → 19",
          body:
            "Remove the pair: 15 + 4 = 19. The leftover cdbc contains no `ab` and no `ba`, so both loops are done.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "d", "b", "c"] },
            {
              kind: "calc",
              label: "score",
              left: "15",
              op: "+",
              right: "4",
              result: "19",
              verdict: "match",
              verdictText: "nothing left to remove",
            },
          ],
        },
        {
          title: "Return 19",
          body:
            "The score is returned: 3 × 5 + 1 × 4 = 19. Each removal is a local choice - but always clearing the richer pair first is what makes it optimal.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "19", sub: "3 × 5 + 1 × 4" },
          ],
        },
      ],
    },
    {
      id: "two-pass-stack",
      name: "Two-pass stack",
      tagline: "Sweep once per pair with a stack: matching neighbours pop, everything else stays.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def maximum_gain(s, x, y):",
        "    pairs = [(better pair, its points), (other pair, its points)]",
        "    text, total = s, 0",
        "    for pair, points in pairs:",
        "        stack = []",
        "        for ch in text:",
        "            stack.append(ch)",
        "            if stack[-2:] == pair:",
        "                pop the top two",
        "                total += points",
        "        text = stack",
        "    return total",
      ],
      code: `def maximum_gain(s, x, y):
    pairs = [("ab", x), ("ba", y)] if x >= y else [("ba", y), ("ab", x)]
    text, total = s, 0
    for pair, points in pairs:
        stack = []
        for ch in text:
            stack.append(ch)
            if len(stack) >= 2 and stack[-2] + stack[-1] == pair:
                stack.pop(); stack.pop()
                total += points
        text = "".join(stack)
    return total`,
      steps: [
        {
          title: "One stack per pair type",
          body:
            "Sweep the string once per pair, in order of value: first `ba` (5), then `ab` (4). A stack holds the characters that could not be removed yet.\n\nWhenever the top two spell the target pair, pop both and score.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "b", "a", "a", "a", "b", "a", "b"],
            },
            {
              kind: "calc",
              label: "which pair first?",
              left: "y = 5",
              op: ">",
              right: "x = 4",
              result: "True",
              verdict: "match",
              verdictText: "clear ba first",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Push c d b c b b",
          body:
            "Every character is pushed onto the stack. The first six are c d b c b b - no `a` has arrived yet, so nothing can pair.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "b", "a", "a", "a", "b", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "ch", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "c" },
                { value: "d" },
                { value: "b" },
                { value: "c" },
                { value: "b" },
                { value: "b" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Top two after 'a'",
          body:
            "Push the `a` at index 6. Now look at the top two stack characters: b and a - exactly `ba`.\n\nThat match is the decision point; nothing is removed yet.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "b", "a", "a", "a", "b", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "ch", index: 6 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "c" },
                { value: "d" },
                { value: "b" },
                { value: "c" },
                { value: "b", state: "compare" },
                { value: "a", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "calc", label: "top two", left: '"b"', op: "+", right: '"a"', result: '"ba"', verdict: "match", verdictText: "target pair" },
          ],
        },
        {
          title: "Pop both: +5",
          body:
            "Remove the top two characters and add 5. The stack is c d b c again, and total = 0 + 5 = 5.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "b", "a", "a", "a", "b", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "out", 6: "out" },
            },
            { kind: "stack", label: "stack", items: [{ value: "c" }, { value: "d" }, { value: "b" }, { value: "c" }], topLabel: "top" },
            { kind: "calc", label: "total", left: "0", op: "+", right: "5", result: "5" },
          ],
        },
        {
          title: "Next a: b a again",
          body:
            "Index 7 is another `a`: push it and the top two are b, a once more.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "b", "a", "a", "a", "b", "a", "b"],
              pointers: [{ name: "ch", index: 7 }],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "out", 6: "visited", 7: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "c" },
                { value: "d" },
                { value: "b" },
                { value: "c" },
                { value: "b", state: "compare" },
                { value: "a", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "calc", label: "top two", left: '"b"', op: "+", right: '"a"', result: '"ba"', verdict: "match", verdictText: "target pair" },
          ],
        },
        {
          title: "Pop again: score 10",
          body:
            "Pop both: total 5 + 5 = 10, stack back to c d b c.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "c" }, { value: "d" }, { value: "b" }, { value: "c" }], topLabel: "top" },
            { kind: "calc", label: "total", left: "5", op: "+", right: "5", result: "10" },
          ],
        },
        {
          title: "'a' then 'b' don't match",
          body:
            "Index 8 is `a`: the top is c, and c + a is not `ba`, so push it. Index 9 is `b`: the top is now a, giving `ab` - but this pass only clears `ba`, so push that too.\n\nWrong order, wrong pair: both characters stay on the stack for the second pass.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "b", "a", "a", "a", "b", "a", "b"],
              pointers: [{ name: "ch", index: 9 }],
              states: { 8: "visited", 9: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "c" },
                { value: "d" },
                { value: "b" },
                { value: "c" },
                { value: "a", state: "compare" },
                { value: "b", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "calc", label: "top two", left: '"a"', op: "+", right: '"b"', result: '"ab"', verdictText: "not the target ba" },
          ],
        },
        {
          title: "b a pairs once more",
          body:
            "Push the `a` at index 10: the top two are b, a.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "b", "a", "a", "a", "b", "a", "b"],
              pointers: [{ name: "ch", index: 10 }],
              states: { 9: "visited", 10: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "c" },
                { value: "d" },
                { value: "b" },
                { value: "c" },
                { value: "a" },
                { value: "b", state: "compare" },
                { value: "a", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "calc", label: "top two", left: '"b"', op: "+", right: '"a"', result: '"ba"', verdict: "match", verdictText: "target pair" },
          ],
        },
        {
          title: "Pop: 15, pass 1 done",
          body:
            "Pop the pair and add 5: total 10 + 5 = 15. The last `b` is pushed with no pair, so pass 1 ends with the leftover c d b c a b.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "d", "b", "c", "b", "b", "a", "a", "a", "b", "a", "b"],
              pointers: [{ name: "ch", index: 11 }],
              states: { 10: "out", 11: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "c" },
                { value: "d" },
                { value: "b" },
                { value: "c" },
                { value: "a" },
                { value: "b" },
              ],
              topLabel: "top",
            },
            { kind: "calc", label: "total", left: "10", op: "+", right: "5", result: "15" },
          ],
        },
        {
          title: "Pass 2: hunt ab",
          body:
            "Now the target is `ab` worth 4, and the text is only the leftover c d b c a b. Push c, d, b, c, a - then look at the `b` at index 5: the top two are a, b.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "leftover",
              chars: true,
              values: ["c", "d", "b", "c", "a", "b"],
              pointers: [{ name: "ch", index: 5 }],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "c" },
                { value: "d" },
                { value: "b" },
                { value: "c" },
                { value: "a", state: "compare" },
                { value: "b", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "calc", label: "top two", left: '"a"', op: "+", right: '"b"', result: '"ab"', verdict: "match", verdictText: "target pair" },
          ],
        },
        {
          title: "Pop: +4 → 19",
          body:
            "Pop both and add 4: 15 + 4 = 19. The remaining stack c d b c holds no more pairs.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "c" }, { value: "d" }, { value: "b" }, { value: "c" }], topLabel: "top" },
            { kind: "calc", label: "total", left: "15", op: "+", right: "4", result: "19", verdict: "match", verdictText: "nothing left" },
          ],
        },
        {
          title: "Return 19",
          body:
            "Both passes are done, so the total is returned. Every character is pushed and popped at most once per pass - two linear sweeps, O(n) overall.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "19", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
