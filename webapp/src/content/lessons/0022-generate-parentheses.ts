import type { Lesson } from "../../lib/types";

export const generateParentheses: Lesson = {
  question: 22,
  statement:
    "Given `n` pairs of parentheses, generate all combinations of well-formed parentheses. A string is well-formed when it has exactly `n` opening and `n` closing brackets and no prefix ever has more closings than openings.",
  example: {
    input: "n = 3",
    output: '["((()))","(()())","(())()","()(())","()()()"]',
    explanation: "These are all 5 balanced strings of 3 pairs - the Catalan number C₃ = 5.",
  },
  tags: ["String", "Dynamic Programming", "Backtracking"],
  approaches: [
    {
      id: "all-strings",
      name: "All strings, then filter",
      tagline: "Build every string of 2n brackets and keep only the balanced ones.",
      time: "O(2²ⁿ · n)",
      space: "O(n) stack + output",
      pseudocode: [
        "def is_valid(s):",
        "    balance = 0",
        "    for ch in s:",
        "        balance += 1 if ch == '(' else -1",
        "        if balance < 0: return False",
        "    return balance == 0",
        "",
        "def build(s):",
        "    if len(s) == 2 * n:",
        "        if is_valid(s): result.append(s)",
        "        return",
        "    build(s + '(')",
        "    build(s + ')')",
        "build('')",
        "return result",
      ],
      code: `def generate_parenthesis(n):
    result = []

    def is_valid(s):
        balance = 0
        for ch in s:
            balance += 1 if ch == "(" else -1
            if balance < 0:
                return False
        return balance == 0

    def build(s):
        if len(s) == 2 * n:
            if is_valid(s):
                result.append(s)
            return
        build(s + "(")
        build(s + ")")

    build("")
    return result`,
      steps: [
        {
          title: "64 candidates for n = 3",
          body:
            "A balanced string of 3 pairs has exactly 6 characters, each one either `(` or `)`. The most literal solution: build every possible string and test each one.\n\nThat is 2 choices per position over 6 positions - 64 candidates, of which only a handful will survive.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "candidates",
              left: "2",
              op: "^",
              right: "6",
              result: "64",
              verdictText: "2 choices × 6 positions",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "length", value: "2 * n = 6" },
              ],
            },
          ],
        },
        {
          title: 'Check "((((((": balance climbs to 6',
          body:
            "`is_valid` walks the string with a balance: `+1` for every `(`, `-1` for every `)`. This candidate is six opens in a row, so the balance climbs 1 → 2 → 3 → 4 → 5 → 6.\n\nNo prefix went negative - only the final value can still reject it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["(", "(", "(", "(", "(", "("],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              caption: "balance after each char: 1 2 3 4 5 6",
            },
            { kind: "vars", items: [{ name: "balance", value: "6", state: "active" }] },
          ],
        },
        {
          title: "6 ≠ 0 → rejected",
          body:
            "At the end the balance is 6, not 0, so the string has unclosed opens and is thrown away.\n\nNo prefix ever went negative here, so the early-exit check never fired - we only learn the answer after scanning all 6 characters.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["(", "(", "(", "(", "(", "("],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              caption: "balance ends at 6 ≠ 0",
            },
            {
              kind: "vars",
              items: [
                { name: "balance", value: "6" },
                { name: "kept?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Check "((()))": balance returns to 0',
          body:
            "Three opens then three closes: the balance goes 1, 2, 3, 2, 1, 0. It never dips below zero and ends exactly at 0 - this one is valid.\n\n`is_valid` returns `True`, so the string is appended to `result`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["(", "(", "(", ")", ")", ")"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
              caption: "balance after each char: 1 2 3 2 1 0",
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "opens − closes = 0 → keep",
            },
          ],
        },
        {
          title: 'Check "(()))(": balance goes negative',
          body:
            'Balance after each character: 1, 2, 1, 0 - and then a fifth character `)` drops it to −1. A prefix with more closings than openings can never be repaired, so `is_valid` returns `False` immediately.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["(", "(", ")", ")", ")", "("],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "compare", 5: "muted" },
              caption: "balance: 1 2 1 0 −1 ...",
            },
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "1",
              result: "−1",
              verdict: "too-small",
              verdictText: "negative → invalid, stop early",
            },
          ],
        },
        {
          title: "5 valid strings out of 64",
          body:
            "Filtering all 64 candidates keeps exactly the 5 balanced strings - the Catalan number C₃.\n\nCorrect, but we built and scanned 64 strings to keep 5. The next approach stops bad strings much earlier.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "candidates", value: "64" },
                { name: "kept", value: "5", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "5 strings",
              sub: "((())) · (()()) · (())() · ()(()) · ()()()",
            },
          ],
        },
      ],
    },
    {
      id: "balance-prune",
      name: "Prune on the balance",
      tagline: "Build one character at a time and never let a prefix close more than it opened.",
      time: "O(4ⁿ/√n)",
      space: "O(n) stack + output",
      pseudocode: [
        "result = []",
        "def build(s, balance):",
        "    if len(s) == 2 * n:",
        "        if balance == 0: result.append(s)",
        "        return",
        "    build(s + '(', balance + 1)       # opening is always safe",
        "    if balance > 0:",
        "        build(s + ')', balance - 1)   # closing needs an open bracket",
        "build('', 0)",
        "return result",
      ],
      code: `def generate_parenthesis(n):
    result = []

    def build(s, balance):
        if len(s) == 2 * n:
            if balance == 0:
                result.append(s)
            return
        build(s + "(", balance + 1)
        if balance > 0:
            build(s + ")", balance - 1)

    build("", 0)
    return result`,
      steps: [
        {
          title: 'Start: s = "", balance 0',
          body:
            "Instead of building blindly, carry the balance along: at every moment it equals opens − closes in the prefix.\n\nThere are only two rules: an open is always allowed, and a close is allowed only while `balance > 0`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: 's="" · balance=0', state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "s", value: '""' },
                { name: "balance", value: "0" },
              ],
            },
          ],
        },
        {
          title: 'Open: "(" → balance 1',
          body:
            "The open branch is always taken: append `(` and add 1 to the balance. The child call goes on top of the stack while the parent waits for it to finish.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "prefix s", chars: true, values: ["("], states: { 0: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: 's="(" · balance=1', state: "active" },
                { name: "build", args: 's="" · balance=0', state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "balance", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Close is blocked at balance 0",
          body:
            "Whenever the balance is 0 there is nothing open to close - adding `)` would give `0 − 1 = −1`, an impossible prefix. The branch is skipped before a single character is built.\n\nThat one guard already throws away every string that closes too early.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "build", args: 's="" · balance=0', state: "active" }] },
            {
              kind: "calc",
              label: "would-be close",
              left: "0",
              op: "−",
              right: "1",
              result: "−1",
              verdict: "too-small",
              verdictText: "negative → close branch skipped",
            },
            { kind: "vars", items: [{ name: "s", value: '""' }] },
          ],
        },
        {
          title: 'Deep path: "(((" · balance 3',
          body:
            "Following opens: each call pushes a frame and increments the balance. With `balance = 3` closing is now allowed three times.\n\nNotice each frame stores its own balance - that is how the recursion knows where it is after returning.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "prefix s",
              chars: true,
              values: ["(", "(", "("],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: 's="(((" · balance=3', state: "active" },
                { name: "build", args: 's="((" · balance=2', state: "waiting" },
                { name: "build", args: 's="(" · balance=1', state: "waiting" },
                { name: "build", args: 's="" · balance=0', state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "balance", value: "3", state: "active" }] },
          ],
        },
        {
          title: 'Three closes → balance 0 → keep "((()))"',
          body:
            "Each close decrements the balance. After 6 characters it is back to 0, so `balance == 0` passes and the string is appended to the result.\n\nThat is one valid string found - without ever scanning it again.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix s",
              chars: true,
              values: ["(", "(", "(", ")", ")", ")"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
              caption: "balance: 1 2 3 2 1 0",
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "opens − closes = 0 → keep",
            },
            {
              kind: "stack",
              label: "s at the leaf",
              items: ["(", "(", "(", ")", ")", ")"].map((ch) => ({ value: ch })),
              topLabel: "top",
            },
          ],
        },
        {
          title: 'Dead end: "()()((" ends at balance 2',
          body:
            "Every prefix of this string was legal - the balance never went negative. But it runs out of characters at balance 2: two opens were never closed, so it is rejected at the very end.\n\nAll 15 non-Catalan survivors die here after being fully built. Balance alone cannot see this coming; the next approach counts the remaining brackets instead.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prefix s",
              chars: true,
              values: ["(", ")", "(", ")", "(", "("],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "compare" },
              caption: "never negative, but not balanced",
            },
            {
              kind: "calc",
              label: "opens − closes",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "too-big",
              verdictText: "≠ 0 → reject at the end",
            },
          ],
        },
        {
          title: "20 completed paths, only 5 kept",
          body:
            "Pruning by balance cuts 64 candidates down to 20 completed 6-character paths - but only 5 of them end at balance 0.\n\nThe other 15 were fully built before being rejected. To kill those branches early we need to know how many opens and closes remain, not just how many are open.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "completed paths", value: "20" },
                { name: "balanced", value: "5", state: "found" },
                { name: "wasted", value: "15", state: "muted" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "5 strings",
              sub: "((())) · (()()) · (())() · ()(()) · ()()()",
            },
          ],
        },
      ],
    },
    {
      id: "backtrack",
      name: "Backtrack with open/close counts",
      tagline: "Open while you can, close only while something is open - every branch is a valid prefix.",
      time: "O(4ⁿ/√n)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "def backtrack(cur, left, right):",
        "    if left == 0 and right == 0:",
        "        result.append(''.join(cur))",
        "        return",
        "    if left > 0:",
        "        cur.append('(')",
        "        backtrack(cur, left - 1, right)",
        "        cur.pop()",
        "    if left < right:",
        "        cur.append(')')",
        "        backtrack(cur, left, right - 1)",
        "        cur.pop()",
        "backtrack([], n, n)",
        "return result",
      ],
      code: `def generate_parenthesis(n):
    result = []

    def backtrack(cur, left, right):
        if left == 0 and right == 0:
            result.append("".join(cur))
            return
        if left > 0:
            cur.append("(")
            backtrack(cur, left - 1, right)
            cur.pop()
        if left < right:
            cur.append(")")
            backtrack(cur, left, right - 1)
            cur.pop()

    backtrack([], n, n)
    return result`,
      steps: [
        {
          title: "Root call: backtrack([], 3, 3)",
          body:
            "`left` counts opens still allowed, `right` counts closes still allowed. Open while `left > 0`; close only while `left < right` - a close is legal only if some open bracket is still unclosed.\n\nAt the root `left == right == 3`, so only the open branch can run.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack", args: "left=3 · right=3", state: "active" }],
            },
            { kind: "stack", label: "cur (shared buffer)", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "3" },
                { name: "open allowed?", value: "yes", state: "found" },
                { name: "close allowed?", value: "no · 3 < 3 is false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Three opens: cur = "((("',
          body:
            "Open branch three times: append `(`, decrement `left`, recurse. Now `left = 0`, so no more opens are possible on this path.\n\nEach call left its parent waiting - four frames stacked, each remembering its own `left` and `right`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "left=0 · right=3", state: "active" },
                { name: "backtrack", args: "left=1 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=2 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=3 · right=3", state: "waiting" },
              ],
            },
            { kind: "stack", label: "cur", items: [{ value: "(" }, { value: "(" }, { value: "(" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "3" },
                { name: "open allowed?", value: "no · left = 0", state: "muted" },
                { name: "close allowed?", value: "yes · 0 < 3", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Record "((()))"',
          body:
            "Close three times: each call appends `)` and decrements `right`. When `left == 0` **and** `right == 0`, the buffer is a complete balanced string - join it and append to `result`.\n\nSeven frames deep, and the first string is done.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "left=0 · right=0", state: "active" },
                { name: "backtrack", args: "left=0 · right=1", state: "waiting" },
                { name: "backtrack", args: "left=0 · right=2", state: "waiting" },
                { name: "backtrack", args: "left=0 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=1 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=2 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=3 · right=3", state: "waiting" },
              ],
            },
            {
              kind: "stack",
              label: "cur",
              items: ["(", "(", "(", ")", ")", ")"].map((v) => ({ value: v })),
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "left + right", value: "0 → record", state: "found" },
                { name: "result size", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unwind, then close at (1, 3)",
          body:
            "After recording, the frames return one by one and each `cur.pop()` removes its `)` again. Back at frame `(1, 3)` the open branch is finished - and `1 < 3` allows a close here instead.\n\n`cur` becomes `(()` and a fresh frame `(1, 2)` starts.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "left=1 · right=2", state: "active" },
                { name: "backtrack", args: "left=1 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=2 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=3 · right=3", state: "waiting" },
              ],
            },
            {
              kind: "stack",
              label: "cur",
              items: [{ value: "(" }, { value: "(" }, { value: ")", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: 'Record "(()())"',
          body:
            "From `(1, 2)` open once → `(0, 2)`, then close twice: `(()())` with both counters at 0. The second string is recorded.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "left=0 · right=0", state: "active" },
                { name: "backtrack", args: "left=0 · right=1", state: "waiting" },
                { name: "backtrack", args: "left=0 · right=2", state: "waiting" },
                { name: "backtrack", args: "left=1 · right=2", state: "waiting" },
                { name: "backtrack", args: "left=1 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=2 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=3 · right=3", state: "waiting" },
              ],
            },
            {
              kind: "stack",
              label: "cur",
              items: ["(", "(", ")", ")", "(", ")"].map((v) => ({ value: v })),
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "result size", value: "2", state: "found" }] },
          ],
        },
        {
          title: 'Close earlier: record "(())()"',
          body:
            "Back at `(1, 2)` again: pop, then close → `(())` → `(1, 1)`. Open → `(())(`, close → `(())()`. The third string is recorded.\n\nThis is the whole pattern - open, descend, close, unwind, try the other branch.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "left=0 · right=0", state: "active" },
                { name: "backtrack", args: "left=0 · right=1", state: "waiting" },
                { name: "backtrack", args: "left=1 · right=1", state: "waiting" },
                { name: "backtrack", args: "left=1 · right=2", state: "waiting" },
                { name: "backtrack", args: "left=1 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=2 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=3 · right=3", state: "waiting" },
              ],
            },
            {
              kind: "stack",
              label: "cur",
              items: ["(", "(", ")", ")", "(", ")"].map((v) => ({ value: v })),
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "result size", value: "3", state: "found" }] },
          ],
        },
        {
          title: 'Close at (2, 3): cur = "()"',
          body:
            "The entire `(` … subtree is exhausted. At frame `(2, 3)` the open branch is done and `2 < 3` allows one close: `cur = ()` and a new frame `(2, 2)` starts.\n\nFrom here the same rules produce the last two strings.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "left=2 · right=2", state: "active" },
                { name: "backtrack", args: "left=2 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=3 · right=3", state: "waiting" },
              ],
            },
            {
              kind: "stack",
              label: "cur",
              items: [{ value: "(" }, { value: ")", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "2" },
                { name: "close allowed?", value: "yes · 2 < 3", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Record "()(())"',
          body:
            "Open at `(2, 2)` → `()(` → `(1, 2)`, open again → `()((` → `(0, 2)`, close twice → `()(())`. Fourth string recorded.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "left=0 · right=0", state: "active" },
                { name: "backtrack", args: "left=0 · right=1", state: "waiting" },
                { name: "backtrack", args: "left=0 · right=2", state: "waiting" },
                { name: "backtrack", args: "left=1 · right=2", state: "waiting" },
                { name: "backtrack", args: "left=2 · right=2", state: "waiting" },
                { name: "backtrack", args: "left=2 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=3 · right=3", state: "waiting" },
              ],
            },
            {
              kind: "stack",
              label: "cur",
              items: ["(", ")", "(", "(", ")", ")"].map((v) => ({ value: v })),
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "result size", value: "4", state: "found" }] },
          ],
        },
        {
          title: 'Last one: "()()()"',
          body:
            "From `(1, 2)` the close branch gives `()()` → `(1, 1)`, open → `()()(` → `(0, 1)`, close → `()()()`. Fifth string recorded, and every frame can now finish.\n\nUnlike the previous approach, every branch that was ever explored was a valid prefix - no completed path gets thrown away.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack", args: "left=0 · right=0", state: "active" },
                { name: "backtrack", args: "left=0 · right=1", state: "waiting" },
                { name: "backtrack", args: "left=1 · right=1", state: "waiting" },
                { name: "backtrack", args: "left=1 · right=2", state: "waiting" },
                { name: "backtrack", args: "left=2 · right=2", state: "waiting" },
                { name: "backtrack", args: "left=2 · right=3", state: "waiting" },
                { name: "backtrack", args: "left=3 · right=3", state: "waiting" },
              ],
            },
            {
              kind: "stack",
              label: "cur",
              items: ["(", ")", "(", ")", "(", ")"].map((v) => ({ value: v })),
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "result size", value: "5", state: "found" }] },
            {
              kind: "answer",
              label: "return",
              value: "5 strings",
              sub: "((())) · (()()) · (())() · ()(()) · ()()()",
            },
          ],
        },
      ],
    },
  ],
};
