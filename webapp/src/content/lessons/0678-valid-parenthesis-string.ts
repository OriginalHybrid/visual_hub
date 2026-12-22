import type { Lesson } from "../../lib/types";

export const validParenthesisString: Lesson = {
  question: 678,
  statement:
    "Given a string `s` made of `(`, `)` and `*`, return true if it is valid: every `(` must be closed by a later `)`, and each `*` may stand for `(`, `)` or nothing at all.",
  example: {
    input: 's = "(*)"',
    output: "true",
    explanation:
      'The star becomes nothing: "()" is balanced. Assigning it "(" or ")" gives "((" or "())" - both invalid. "(*))" is also true, while "(" is false.',
  },
  tags: ["String", "Dynamic Programming", "Stack", "Greedy"],
  approaches: [
    {
      id: "try-every-replacement",
      name: "Try every replacement",
      tagline: "Each star has three lives - build all 3^k strings and check each one.",
      time: "O(3^k · n)",
      space: "O(n)",
      pseudocode: [
        "dfs(i, built):",
        "    if i == len(s): return is_valid(built)",
        "    if s[i] != '*': return dfs(i+1, built + s[i])",
        "    for choice in ('(', ')', ''):",
        "        if dfs(i+1, built + choice): return True",
        "    return False",
        "is_valid(t):",
        "    depth = 0",
        "    for c in t:",
        "        depth += 1 if c == '(' else -1",
        "        if depth < 0: return False",
        "    return depth == 0",
      ],
      code: `def check_valid(s):
    def is_valid(t):
        depth = 0
        for c in t:
            depth += 1 if c == '(' else -1
            if depth < 0:
                return False
        return depth == 0

    def dfs(i, built):
        if i == len(s):
            return is_valid(built)
        if s[i] != '*':
            return dfs(i + 1, built + s[i])
        return (dfs(i + 1, built + '(') or
                dfs(i + 1, built + ')') or
                dfs(i + 1, built + ''))

    return dfs(0, '')`,
      steps: [
        {
          title: "s = '(*)' → one star, three branches",
          body:
            "The only `*` may become `'('`, `')'` or the empty string, so there are `3¹ = 3` candidates: `\"(()\"`, `\"())\"` and `\"()\"`.\n\nThe search tries them depth-first, checking each candidate for balance.",
          pseudoLine: 1,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "*", ")"],
              states: { 0: "muted", 1: "active", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "stars", value: "1" },
                { name: "candidates", value: "3¹ = 3" },
              ],
            },
          ],
        },
        {
          title: "i = 0 is '(' → one branch only",
          body:
            "At a non-star character there is nothing to choose: append it and recurse. The call stack now holds `dfs(i=1, built='(')`.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "*", ")"],
              states: { 0: "visited", 1: "active", 2: "muted" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=1, built='('", state: "active" }],
            },
          ],
        },
        {
          title: "i = 1 is '*' → try '(' first",
          body:
            "Now three recursive calls are possible; Python evaluates them left to right, so `'('` goes first. The parent call waits for the result.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=2, built='(('", state: "active" },
                { name: "dfs", args: "i=1, built='('", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "choice", value: "'('" },
                { name: "built", value: "'(('" },
              ],
            },
          ],
        },
        {
          title: "i = 2 is ')' → built = '(()'",
          body:
            "The last character is a plain `')'`, so it is appended too. `i` reaches `len(s) = 3` and the recursion stops: the candidate is complete.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=3, built='(()'", state: "returning" }],
            },
            {
              kind: "array",
              label: "built",
              chars: true,
              values: ["(", "(", ")"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "Walk '(()': depth 1 → 2 → 1",
          body:
            "`is_valid` replays the string: every `'('` adds 1, every `')'` subtracts 1. Starting from 0: after `'('` → 1, after `'('` → 2, after `')'` → 1.\n\nThe depth never went negative, so the only remaining question is where it ended.",
          pseudoLine: 10,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "built",
              chars: true,
              values: ["(", "(", ")"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            { kind: "vars", items: [{ name: "depth steps", value: "0 → 1 → 2 → 1" }] },
          ],
        },
        {
          title: "depth 1 ≠ 0 → reject this branch",
          body:
            "A valid string must end at depth 0. Here `1 == 0` is False, so `is_valid('(()')` returns False and the search backtracks to the star.",
          pseudoLine: 12,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "0",
              result: "False",
              verdict: "too-big",
              verdictText: "one '(' left unclosed",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=2, built='(('", state: "returning" }],
            },
          ],
        },
        {
          title: "Second choice: ')' → built = '())'",
          body:
            "Back at the star, the next alternative is `')'`. The new candidate `'())'` is walked immediately: 1 → 0 → −1.\n\nThe third character pushes the depth below zero - a `')'` with no `'('` left to close.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "built",
              chars: true,
              values: ["(", ")", ")"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "depth steps", value: "0 → 1 → 0 → −1" },
                { name: "at char 3", value: "−1 < 0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=3, built='())'", state: "active" }],
            },
          ],
        },
        {
          title: "−1 < 0 → invalid, backtrack",
          body:
            "A negative depth can never recover - no later character can un-close a parenthesis. `is_valid` returns False at once and the search tries the last alternative.",
          pseudoLine: 11,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "1",
              result: "−1",
              verdict: "too-small",
              verdictText: "depth below zero → invalid",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=2, built='()'", state: "active" }],
            },
          ],
        },
        {
          title: "Third choice: '' → '()' is valid",
          body:
            "With the star removed, the candidate is `'()'`: depth 1 → 0, never negative, and it ends at 0. `is_valid` returns True and the `or` chain short-circuits.\n\nOne valid assignment is enough - the answer is True.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "built",
              chars: true,
              values: ["(", ")"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "ends balanced",
            },
            { kind: "answer", label: "return", value: "true", sub: 'star = empty gives "()"' },
          ],
        },
      ],
    },
    {
      id: "two-stacks",
      name: "Two stacks",
      tagline: "Keep the indices of unmatched '(' and '*' in two stacks and pair them up at the end.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "opens, stars = [], []",
        "for i, c in enumerate(s):",
        "    if c == '(': opens.append(i)",
        "    elif c == '*': stars.append(i)",
        "    elif opens: opens.pop()",
        "    elif stars: stars.pop()",
        "    else: return False",
        "while opens:",
        "    if not stars or opens.pop() > stars.pop(): return False",
        "return True",
      ],
      code: `def check_valid(s):
    opens, stars = [], []
    for i, c in enumerate(s):
        if c == '(':
            opens.append(i)
        elif c == '*':
            stars.append(i)
        else:
            if opens:
                opens.pop()
            elif stars:
                stars.pop()
            else:
                return False
    while opens:
        if not stars or opens.pop() > stars.pop():
            return False
    return True`,
      steps: [
        {
          title: "Two stacks of indices",
          body:
            "`opens` remembers where each unmatched `'('` sits; `stars` remembers where each `'*'` sits. Indices matter because a star may only close a parenthesis to its **left**.\n\nScan left to right: `')'` is the only character that must find a partner.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", "*", ")"] },
            { kind: "stack", label: "opens", items: [], topLabel: "top" },
            { kind: "stack", label: "stars", items: [], topLabel: "top" },
          ],
        },
        {
          title: "i = 0: '(' → push 0",
          body:
            "An opening parenthesis is not a problem yet - it only might become one. Push its index onto `opens`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "*", ")"],
              states: { 0: "active" },
            },
            { kind: "stack", label: "opens", items: [{ value: "0", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "stars", items: [], topLabel: "top" },
          ],
        },
        {
          title: "i = 1: '*' → push 1",
          body:
            "The star could be anything, so we do not decide yet - just remember its index. The decision is postponed until we know what is needed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "*", ")"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "stack", label: "opens", items: [{ value: "0" }], topLabel: "top" },
            { kind: "stack", label: "stars", items: [{ value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 2: ')' → pop the newest '('",
          body:
            "A closing parenthesis first looks for a real `'('`. `opens` is not empty, so its top index 0 is popped and matched - the star at 1 is not needed.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "*", ")"],
              states: { 0: "found", 1: "visited", 2: "active" },
            },
            { kind: "stack", label: "opens", items: [{ value: "0", state: "out" }], topLabel: "popped" },
            { kind: "stack", label: "stars", items: [{ value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "After the scan: opens is empty",
          body:
            "Every `')'` found a `'('`, so nothing is left in `opens` and the repair loop `while opens:` does not run - the function returns True.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "stack", label: "opens", items: [], topLabel: "top" },
            { kind: "stack", label: "stars", items: [{ value: "1", state: "muted" }], topLabel: "unused" },
            { kind: "vars", items: [{ name: "leftover opens", value: "0" }] },
          ],
        },
        {
          title: "Order matters: '*(' would fail",
          body:
            "The repair loop is what makes the method complete. For `s = '*('` the leftover `'('` sits at index 1 and the only star at index 0: `1 > 0`, so the star lies **before** the parenthesis it would have to close.\n\nThat is why the stacks store indices and not just counts.",
          pseudoLine: 9,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Why indices, not counts",
            text: "Counting alone would accept '*(' - one star, one open. The index comparison rejects it because a star can only close parentheses to its left.",
          },
          visual: [
            {
              kind: "array",
              label: "s (hypothetical)",
              chars: true,
              values: ["*", "("],
              states: { 0: "muted", 1: "active" },
            },
            {
              kind: "calc",
              label: "leftover '(' vs star",
              left: "1",
              op: ">",
              right: "0",
              result: "True",
              verdict: "too-big",
              verdictText: "star at 0 is too early to close '(' at 1",
            },
          ],
        },
        {
          title: "Return True for '(*)'",
          body:
            "All parentheses are matched (the star was never needed), so `check_valid('(*)')` is True.\n\nTime is O(n) - one pass plus one repair loop - and the stacks cost O(n) space, which the next approach removes.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "for s = \"(*)\"" }],
        },
      ],
    },
    {
      id: "min-max-open",
      name: "Min/max open range",
      tagline: "Track the lowest and highest possible number of open parentheses - if 0 survives to the end, s is valid.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "low = high = 0        # range of possible open counts",
        "for c in s:",
        "    if c == '(': low += 1; high += 1",
        "    elif c == ')': low -= 1; high -= 1",
        "    else: low -= 1; high += 1   # '*' as ')' or '('",
        "    if high < 0: return False  # even the best case fails",
        "    low = max(low, 0)         # opens cannot be negative",
        "return low == 0",
      ],
      code: `def check_valid(s):
    low = high = 0
    for c in s:
        if c == '(':
            low += 1
            high += 1
        elif c == ')':
            low -= 1
            high -= 1
        else:
            low -= 1
            high += 1
        if high < 0:
            return False
        low = max(low, 0)
    return low == 0`,
      steps: [
        {
          title: "Track a range, not one count",
          body:
            "Because each `'*'` can be `'('`, `')'` or empty, many open-counts are possible at the same moment. Only the smallest (`low`) and largest (`high`) matter - 0 is possible exactly when it lies inside that range at the end.\n\nBoth start at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "*", ")"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              label: "possible opens",
              items: [
                { name: "low", value: "0" },
                { name: "high", value: "0" },
              ],
            },
          ],
        },
        {
          title: "c = '(': both bounds +1",
          body:
            "A real `'('` is not optional, so every possible count grows: `low = 0 + 1 = 1` and `high = 0 + 1 = 1`.\n\nThe range collapses to the single value 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "*", ")"],
              states: { 0: "active", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              label: "possible opens",
              items: [
                { name: "low", value: "0 + 1 = 1", state: "new" },
                { name: "high", value: "0 + 1 = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "c = '*': the range widens",
          body:
            "The star can be `')'` - lowering the count to `1 - 1 = 0` - or `'('` - raising it to `1 + 1 = 2`. Counts in between are reachable too.\n\nSo `low = 0`, `high = 2`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "*", ")"],
              states: { 0: "visited", 1: "active", 2: "muted" },
            },
            {
              kind: "vars",
              label: "possible opens",
              items: [
                { name: "low", value: "1 − 1 = 0", state: "new" },
                { name: "high", value: "1 + 1 = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "c = ')': compute the raw bounds",
          body:
            "First just apply the `')'` arithmetic to both ends of the range: `low = 0 - 1 = -1` and `high = 2 - 1 = 1`.\n\nNo decision yet - these are the numbers the checks will use.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "*", ")"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", label: "low", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "calc", label: "high", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "high = 1 ≥ 0 → keep going; clamp low",
          body:
            "`high < 0` would mean even the most optimistic assignment of stars leaves a `')'` unmatched - that would be False. Here `high = 1`, so the prefix is still possible.\n\n`low = -1` is impossible, though: open parentheses can never be negative, so clip it: `low = max(-1, 0) = 0`. The range is now `[0, 1]`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              label: "possible opens",
              items: [
                { name: "low", value: "max(−1, 0) = 0", state: "new" },
                { name: "high", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "high check",
              left: "1",
              op: "≥",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "not impossible yet",
            },
          ],
        },
        {
          title: "End: low == 0 → True",
          body:
            "The loop is over. `low = 0` means a balanced assignment is still reachable, so the answer is True.\n\nFor comparison: `s = '('` ends with range `[1, 1]` → False, and `'(*))'` ends `[0, 0]` → True.",
          pseudoLine: 8,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "The same idea in two passes",
            text: "Scan left→right treating '*' as '(' - the count must never go negative - then right→left treating '*' as ')'. The range version does both directions at once.",
          },
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "0 opens is reachable",
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: 's = "(*)" · O(n) time · O(1) space',
            },
          ],
        },
      ],
    },
  ],
};
