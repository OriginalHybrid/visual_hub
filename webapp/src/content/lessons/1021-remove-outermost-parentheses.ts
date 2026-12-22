import type { Lesson } from "../../lib/types";

const S = ["(", "(", ")", "(", ")", ")", "(", "(", ")", ")"];

export const removeOutermostParentheses: Lesson = {
  question: 1021,
  statement:
    "A valid parentheses string is primitive if it is non-empty and cannot be split into two non-empty valid parentheses strings. Given a valid parentheses string `s`, remove the outermost parentheses of every primitive part of its decomposition and return the result.",
  example: {
    input: 's = "(()())(())"',
    output: '"()()()"',
    explanation:
      'The primitive decomposition is "(()())" + "(())". Stripping each outer pair leaves "()()" + "()" = "()()()".',
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "split-primitives",
      name: "Split into primitives",
      tagline: "Find where the balance returns to zero, then cut the first and last character off each piece.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parts, depth, start = [], 0, 0",
        "for i, ch in enumerate(s):",
        "    depth += 1 if ch == '(' else -1",
        "    if depth == 0:",
        "        parts.append(s[start+1:i])",
        "        start = i + 1",
        "return \"\".join(parts)",
      ],
      code: `def remove_outer_parentheses(s):
    parts, depth, start = [], 0, 0
    for i, ch in enumerate(s):
        depth += 1 if ch == '(' else -1
        if depth == 0:
            parts.append(s[start+1:i])
            start = i + 1
    return "".join(parts)`,
      steps: [
        {
          title: "Scan once, cut when the balance hits 0",
          body:
            "A primitive part starts where the balance is 0 and ends at the first index where it returns to 0. So walk `s` once with a running `depth`; every time it hits 0, slice out the primitive and drop its outermost pair.\n\n`start` remembers where the current primitive began. The strip under the string fills with the depth after each character.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            {
              kind: "array",
              label: "depth after each char",
              values: ["·", "·", "·", "·", "·", "·", "·", "·", "·", "·"],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "parts", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "i = 0: depth 0 + 1 = 1",
          body:
            "`s[0] = '('`, so the depth grows. The arithmetic comes first: `0 + 1 = 1`.\n\n1 is not 0, so the primitive is still open - no split.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 0: "active" } },
            {
              kind: "array",
              label: "depth after each char",
              values: [1, "·", "·", "·", "·", "·", "·", "·", "·", "·"],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 1..2: up to 2, back to 1",
          body:
            "`'('` raises the depth to `1 + 1 = 2`, then `')'` lowers it to `2 − 1 = 1`.\n\nStill not 0, so we keep scanning.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 1: "visited", 2: "active" },
            },
            {
              kind: "array",
              label: "depth after each char",
              values: [1, 2, 1, "·", "·", "·", "·", "·", "·", "·"],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 3..4: the same bump",
          body:
            "`'('` → `1 + 1 = 2`, `')'` → `2 − 1 = 1`. The depth never reaches 0 inside the outer pair - exactly as expected, since the whole prefix is one primitive.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 3: "visited", 4: "active" },
            },
            {
              kind: "array",
              label: "depth after each char",
              values: [1, 2, 1, 2, 1, "·", "·", "·", "·", "·"],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 5: depth 1 − 1 = 0",
          body:
            "The final `')'` of the first primitive: `1 − 1 = 0`. The balance is back to zero - that is the signal that `s[0..5]` is a complete primitive.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 5: "active" } },
            {
              kind: "array",
              label: "depth after each char",
              values: [1, 2, 1, 2, 1, 0, "·", "·", "·", "·"],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "balance 0 → primitive complete",
            },
          ],
        },
        {
          title: 'Emit s[1:5] = "()()"',
          body:
            '`s[start+1:i]` = `s[1:5]` = `"()()"` - the primitive without its first and last character. Append it to `parts`, then move `start` to `i + 1 = 6`.\n\nThe window shows the primitive that was just cut.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "out", 5: "out", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 0, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "parts", value: '["()()"]', state: "new" },
                { name: "start", value: "6" },
              ],
            },
          ],
        },
        {
          title: "i = 6..8: second primitive climbs",
          body:
            "Starting at `start = 6` the balance climbs again: `0 + 1 = 1`, `1 + 1 = 2`, `2 − 1 = 1`. Nothing is zero yet, so no new cut.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 6: "visited", 7: "visited", 8: "active" },
            },
            {
              kind: "array",
              label: "depth after each char",
              values: [1, 2, 1, 2, 1, 0, 1, 2, 1, "·"],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 9: depth 1 − 1 = 0",
          body:
            "The last character closes the second primitive: `1 − 1 = 0`. Once more the balance signals a complete primitive.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 9: "active" } },
            {
              kind: "array",
              label: "depth after each char",
              values: [1, 2, 1, 2, 1, 0, 1, 2, 1, 0],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "balance 0 → primitive complete",
            },
          ],
        },
        {
          title: 'Emit s[7:9] = "()"',
          body:
            '`s[7:9]` is `"()"`. Append it: `parts = ["()()", "()"]`. `start` becomes 10 and the scan ends.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 6: "out", 9: "out", 7: "found", 8: "found" },
              window: { from: 6, to: 9 },
            },
            {
              kind: "vars",
              items: [
                { name: "parts", value: '["()()", "()"]', state: "new" },
                { name: "start", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Join the parts",
          body: '`"()()" + "()" = "()()()"`. Return the joined string.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [{ name: "parts", value: '["()()", "()"]' }],
            },
            { kind: "answer", label: "return", value: '"()()()"', sub: "each primitive minus its outer pair" },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack of open parentheses",
      tagline: "Push every opener, pop on every closer - keep a character only when the stack proves it is not outermost.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack, result = [], []",
        "for ch in s:",
        "    if ch == '(':",
        "        if stack: result.append(ch)",
        "        stack.append(ch)",
        "    else:",
        "        stack.pop()",
        "        if stack: result.append(ch)",
        'return "".join(result)',
      ],
      code: `def remove_outer_parentheses(s):
    stack, result = [], []
    for ch in s:
        if ch == '(':
            if stack:
                result.append(ch)
            stack.append(ch)
        else:
            stack.pop()
            if stack:
                result.append(ch)
    return "".join(result)`,
      steps: [
        {
          title: "The stack is the nesting depth",
          body:
            "The stack holds the currently open parentheses, so its height IS the nesting depth. A `'('` is outermost exactly when the stack is empty before pushing; a `')'` is outermost when the stack is empty after popping.\n\nEach step below shows the stack exactly as the `if` sees it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "result", value: '""' }] },
          ],
        },
        {
          title: "ch0 '(': stack empty → skip",
          body:
            "The check runs before the push: `if stack` sees `[]`, so this `'('` is an outermost character and is **not** appended.\n\nThen it is pushed - depth becomes 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 0: "active" } },
            { kind: "stack", label: "stack", items: [], topLabel: "what the if sees" },
            {
              kind: "vars",
              items: [
                { name: "result", value: '""' },
                { name: "pushed", value: "'('" },
              ],
            },
          ],
        },
        {
          title: "ch1 '(': stack non-empty → keep",
          body:
            "Now `if stack` sees `[\"(\"]`, so this `'('` is inner: append it. Push it too - depth 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(" }] },
            { kind: "vars", items: [{ name: "result", value: '"("', state: "new" }] },
          ],
        },
        {
          title: "ch2 ')': pop, stack non-empty → keep",
          body:
            "A closer always pops first: the stack drops back to `[\"(\"]`. The check runs **after** the pop - non-empty means this `')'` closes an inner pair, so append it.\n\nResult so far: `\"()\"`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 2: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "(" }], topLabel: "after the pop" },
            { kind: "vars", items: [{ name: "result", value: '"()"', state: "new" }] },
          ],
        },
        {
          title: "ch3-4: keep the inner pair",
          body:
            "`'('` at 3: stack is non-empty → keep, push (depth 2). `')'` at 4: pop → `[\"(\"]` → still non-empty → keep.\n\nResult grows to `\"()()\"` - the first primitive is almost done.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 3: "visited", 4: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(" }] },
            { kind: "vars", items: [{ name: "result", value: '"()()"', state: "new" }] },
          ],
        },
        {
          title: "ch5 ')': pop empties → skip",
          body:
            "Pop the last `'('`: the stack becomes `[]`. The check sees empty, so this `')'` is the outer closer and is skipped.\n\nThat completes the first primitive: `(()())` contributed `()()`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 5: "active" } },
            { kind: "stack", label: "stack", items: [], topLabel: "after the pop" },
            { kind: "vars", items: [{ name: "result", value: '"()()"' }] },
          ],
        },
        {
          title: "ch6 '(': stack empty → skip",
          body:
            "A new primitive begins. `if stack` sees `[]` → skip the character, then push it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "out", 5: "out", 6: "active" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "what the if sees" },
            { kind: "vars", items: [{ name: "result", value: '"()()"' }] },
          ],
        },
        {
          title: "ch7-8: keep the inner pair",
          body:
            "`'('` at 7: non-empty → keep, push. `')'` at 8: pop → `[\"(\"]` → non-empty → keep.\n\nResult: `\"()()\" + \"()\"` so far.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 7: "visited", 8: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(" }] },
            { kind: "vars", items: [{ name: "result", value: '"()()()"', state: "new" }] },
          ],
        },
        {
          title: "ch9 ')': pop empties → skip",
          body:
            "Pop the last opener → `[]` → the outer closer is skipped. Every kept character was an inner one: the result is `\"()()()\"`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "out", 5: "out", 6: "out", 9: "out", 1: "found", 2: "found", 3: "found", 4: "found", 7: "found", 8: "found" },
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "answer", label: "return", value: '"()()()"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "depth-counter",
      name: "Depth counter",
      tagline: "The stack only ever holds '(' - so one integer replaces it. Keep a character when the depth says it is inner.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "depth, result = 0, []",
        "for ch in s:",
        "    if ch == '(':",
        "        if depth > 0: result.append(ch)",
        "        depth += 1",
        "    else:",
        "        depth -= 1",
        "        if depth > 0: result.append(ch)",
        'return "".join(result)',
      ],
      code: `def remove_outer_parentheses(s):
    depth, result = 0, []
    for ch in s:
        if ch == '(':
            if depth > 0:
                result.append(ch)
            depth += 1
        else:
            depth -= 1
            if depth > 0:
                result.append(ch)
    return "".join(result)`,
      steps: [
        {
          title: "One integer instead of a stack",
          body:
            "Every opener on the stack is the same character `'('`, so the stack's height is all that matters. `depth` counts it: `'('` adds 1, `')'` subtracts 1.\n\nA `'('` is outermost when `depth` is 0 before adding; a `')'` is outermost when `depth` is 0 after subtracting.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: S },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "0" },
                { name: "result", value: '""' },
              ],
            },
          ],
        },
        {
          title: "ch0 '(': depth 0 → skip",
          body:
            "Check first: `depth > 0` is False, so the outermost `'('` is not appended.\n\nThen the counter grows: `0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 0: "active" } },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "depth was 0 → skipped",
            },
            { kind: "vars", items: [{ name: "depth", value: "1", state: "new" }] },
          ],
        },
        {
          title: "ch1 '(': depth 1 > 0 → keep",
          body: "`depth` is 1, so this is an inner opener: append it. Then `1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 1: "active" } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "2", state: "new" },
                { name: "result", value: '"("' },
              ],
            },
          ],
        },
        {
          title: "ch2 ')': depth 2 − 1 = 1 → keep",
          body:
            "For a closer the subtraction comes first: `2 − 1 = 1`. The check runs after it, and 1 > 0 means this was an inner closer → append.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 2: "active" } },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "1", state: "new" },
                { name: "result", value: '"()"' },
              ],
            },
          ],
        },
        {
          title: "ch3-4: keep the inner pair",
          body:
            "`'('`: `1 + 1 = 2`, depth was positive → keep. `')'`: `2 − 1 = 1`, still positive → keep.\n\nResult `\"()()\"`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 3: "visited", 4: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "result", value: '"()()"', state: "new" }] },
          ],
        },
        {
          title: "ch5 ')': depth 1 − 1 = 0 → skip",
          body:
            "After the subtraction the depth is 0 - this `')'` closes the outermost pair, so it is skipped. The first primitive is complete.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 5: "active" } },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "depth 0 → outer closer, skipped",
            },
            { kind: "vars", items: [{ name: "depth", value: "0", state: "new" }] },
          ],
        },
        {
          title: "ch6 '(': depth 0 → skip",
          body: "A new primitive starts. The check sees 0 → skip, then `0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 6: "active" } },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "depth was 0 → skipped",
            },
            { kind: "vars", items: [{ name: "depth", value: "1", state: "new" }] },
          ],
        },
        {
          title: "ch7-8: keep the inner pair",
          body:
            "`'('`: `1 + 1 = 2` with depth 1 → keep. `')'`: `2 − 1 = 1` → keep.\n\nResult `\"()()\" + \"()\"`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 7: "visited", 8: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "result", value: '"()()()"', state: "new" }] },
          ],
        },
        {
          title: "ch9 ')': depth 0 → skip",
          body:
            "`1 − 1 = 0` → the last outer closer is skipped too. Every primitive has now contributed only its inner characters.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: S, states: { 9: "active" } },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "depth 0 → outer closer, skipped",
            },
            { kind: "vars", items: [{ name: "depth", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Return the kept characters",
          body:
            "Join the result list: `\"()()\" + \"()\" = \"()()()\"`. One pass, one integer of extra state - the optimal approach.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: '"()()()"', sub: "O(n) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
