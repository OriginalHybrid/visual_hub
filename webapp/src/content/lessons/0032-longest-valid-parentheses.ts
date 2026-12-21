import type { Lesson } from "../../lib/types";

export const longestValidParentheses: Lesson = {
  question: 32,
  statement:
    "Given a string `s` containing just the characters `(` and `)`, return the length of the longest valid (well-formed) parentheses substring. A substring is valid when every `(` is closed by a later `)` in the correct nesting order.",
  example: {
    input: 's = ")()())"',
    output: "4",
    explanation: 'The longest valid substring is "()()" - indexes 1 through 4.',
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "every-start",
      name: "Every start, scan right",
      tagline:
        "For each start, grow the end while the balance stays non-negative - every zero balance is a valid substring.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    balance = 0",
        "    for j in range(i, n):",
        "        balance += 1 if s[j] == '(' else -1",
        "        if balance < 0: break",
        "        if balance == 0: best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def longest_valid_parentheses(s):
    best = 0
    for i in range(len(s)):
        balance = 0
        for j in range(i, len(s)):
            balance += 1 if s[j] == "(" else -1
            if balance < 0:
                break
            if balance == 0:
                best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "i = 0: reset balance",
          body:
            "A valid substring can start anywhere. Fix `i` as its start, reset `balance = 0`, and let `j` grow the end one character at a time.\n\n`balance` is the number of unmatched `(` inside `s[i..j]`: +1 for an opener, −1 for a closer.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "balance", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First char is ) → balance −1",
          body:
            "At `j = 0` the character is `)`, so the balance becomes `0 - 1 = -1`.\n\nA closer with no opener before it can never be part of a valid substring - the arithmetic says so before we decide anything.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 0: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "balance", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "vars", items: [{ name: "balance", value: "−1", state: "active" }] },
          ],
        },
        {
          title: "Negative → break this start",
          body:
            "`-1 < 0`, so the inner loop breaks: every substring starting at 0 is dead. `i` moves on to 1 and the scan restarts.\n\nThis early exit is what keeps the brute force at O(n²) instead of O(n³).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1", state: "new" },
                { name: "balance", value: "reset to 0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: () balances to 0",
          body:
            "Start at 1: `(` raises the balance to 1, then `)` at `j = 2` brings it back to 0. Zero means every opener so far is matched - `s[1..2] = \"()\"` is valid, length `2 - 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 1: "found", 2: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "calc",
              label: "balance",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "valid substring, length 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Same start: ()() → length 4",
          body:
            "The scan from 1 continues: `(` → 1, `)` → 0 again at `j = 4`. Another zero, and this one is longer: `best = 4`.\n\nThe window covers `s[1..4] = \"()()\"`, the run that wins.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "calc",
              label: "balance",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "valid substring, length 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "The next ) goes negative",
          body:
            "At `j = 5`: `balance = 0 - 1 = -1` - one closer too many. Break again.\n\nNo start can beat 4 now: start 3 gives a run of 2, and starts 4 and 5 begin with `)` and die instantly.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "balance", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "All starts are exhausted and `best` never exceeded 4. Correct - but in the worst case each start rescans most of the string, which is O(n²).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: '"()()"' },
          ],
        },
      ],
    },
    {
      id: "stack-of-indices",
      name: "Stack of indices",
      tagline:
        "Push every '(' index; on ')' pop and measure from the new top - or from the last unmatched ')'.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "stack = [-1]                  # base index before the run",
        "for i, ch in enumerate(s):",
        "    if ch == '(':",
        "        stack.append(i)",
        "    else:",
        "        stack.pop()",
        "        if not stack:",
        "            stack.append(i)   # unmatched ')' is the new base",
        "        else:",
        "            best = max(best, i - stack[-1])",
        "return best",
      ],
      code: `def longest_valid_parentheses(s):
    best = 0
    stack = [-1]                  # base index before the current run
    for i, ch in enumerate(s):
        if ch == "(":
            stack.append(i)
        else:
            stack.pop()
            if not stack:
                stack.append(i)   # unmatched ")" becomes the base
            else:
                best = max(best, i - stack[-1])
    return best`,
      steps: [
        {
          title: "Initialize: stack = [−1]",
          body:
            "The stack stores **indexes**, not characters. `-1` is a sentinel: the base position just before the string.\n\nWhen a run of pairs closes at index `i`, its length is `i - stack[-1]` - the distance from the base (or the last unmatched `)`) to `i`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "−1", state: "muted" }],
              topLabel: "base",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 0: unmatched ) → base 0",
          body:
            "`s[0] = ')'` is a closer, so pop. The stack is now empty - this `)` has no opener to match.\n\nAn unmatched `)` can never be inside a valid substring, so it becomes the new base: push `0`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0", state: "found" }],
              topLabel: "new base",
            },
          ],
        },
        {
          title: "i = 1: ( is pushed",
          body:
            "An opener is a potential start, so push its index. The stack `[0, 1]` reads bottom-to-top: base 0, then the open `(` at 1.\n\nOnly indexes are stored - `(` versus `)` is already known from `s[i]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "i = 2: ) closes the pair at 1",
          body:
            "Pop the top opener (index 1). The stack is not empty, so the run's base is the new top, 0. Compute the length: `2 - 0 = 2` → `best = 2`.\n\nThis is why the sentinel matters: it lets us measure a run that starts at index 1.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 1, to: 2 },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0", state: "muted" }],
              topLabel: "base",
            },
            {
              kind: "calc",
              label: "i − stack[-1]",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "valid run of length 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 3: another ( pushed",
          body: "Push 3: the stack is `[0, 3]`. The base 0 still remembers where the current run starts.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "i = 4: ) → length 4",
          body:
            "Pop 3; the top is again 0: `4 - 0 = 4` → `best = 4`. The whole stretch `s[1..4]` is balanced.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 1, to: 4 },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0", state: "muted" }],
              topLabel: "base",
            },
            {
              kind: "calc",
              label: "i − stack[-1]",
              left: "4",
              op: "−",
              right: "0",
              result: "4",
              verdict: "match",
              verdictText: "valid run of length 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 5: unmatched ) → base 5",
          body:
            "Pop 0 → empty. This final `)` is unmatched, so push 5 as the new base. Nothing after it can extend a run to the left.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "5", state: "found" }],
              topLabel: "new base",
            },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "Every index is pushed and popped at most once - O(n) time, with O(n) space for the stack in the worst case.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "answer", label: "return", value: "4", sub: '"()()"' },
          ],
        },
      ],
    },
    {
      id: "two-pass-counters",
      name: "Two counters, two passes",
      tagline:
        "Count opens and closes in both directions: equal counts mark a valid run, an excess closer resets it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "scan(chars, opener):",
        "    opens = closes = best = 0",
        "    for ch in chars:",
        "        if ch == opener: opens += 1",
        "        else: closes += 1",
        "        if opens == closes: best = max(best, 2 * opens)",
        "        elif closes > opens: opens = closes = 0",
        "    return best",
        "return max(scan(s, '('), scan(reversed(s), ')'))",
      ],
      code: `def longest_valid_parentheses(s):
    def scan(chars, opener):
        opens = closes = best = 0
        for ch in chars:
            if ch == opener:
                opens += 1
            else:
                closes += 1
            if opens == closes:
                best = max(best, 2 * opens)
            elif closes > opens:
                opens = closes = 0
        return best
    return max(scan(s, "("), scan(reversed(s), ")"))`,
      steps: [
        {
          title: "Forward pass: ( opens, ) closes",
          body:
            "Scan left to right with two counters. When `opens == closes`, everything seen so far is balanced → record `2 * opens`.\n\nWhen `closes > opens`, a `)` has no partner → reset both counters and start a fresh run.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "opens", value: "0" },
                { name: "closes", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: ) → closes = 1",
          body: "The first character is a closer, so `closes` becomes 1 while `opens` stays 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "closes", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "opens", value: "0" },
                { name: "closes", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "closes > opens → reset",
          body:
            "`1 > 0`: this `)` can never be matched by anything to its left. Both counters drop to 0 and the run effectively restarts after index 0.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 0: "out" },
            },
            { kind: "calc", left: "1", op: ">", right: "0", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "opens", value: "0", state: "new" },
                { name: "closes", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1..2: () → best = 2",
          body:
            "`(` makes opens 1, `)` makes closes 1 - equal. The run is balanced, so `best = 2 * 1 = 2`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 1: "visited", 2: "found" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "balanced run",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 3..4: ()() → best = 4",
          body: "The counters climb together: 2 and 2 at index 4 → `best = 2 * 2 = 4`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match" },
            {
              kind: "vars",
              items: [
                { name: "opens", value: "2" },
                { name: "closes", value: "2" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 5: extra ) → reset",
          body: "One more closer: `3 > 2`, so the counters reset. The forward pass ends with `best = 4`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "opens", value: "0" },
                { name: "closes", value: "0" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Backward pass, then return 4",
          body:
            "The forward pass misses runs cut off by an extra `(` on the left - like `\"(()\"`, where it ends with opens 2, closes 1 and records nothing. Scanning right to left with `)` as the opener catches exactly those mirror cases.\n\nHere the backward pass finds nothing longer, so the answer stays 4 - using O(1) extra space.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s (scanned right to left)",
              chars: true,
              values: [")", "(", ")", "(", ")", ")"],
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "opens", value: "0" },
                { name: "closes", value: "0" },
                { name: "best", value: "4" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
