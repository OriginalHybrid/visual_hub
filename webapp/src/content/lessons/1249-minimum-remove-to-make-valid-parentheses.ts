import type { Lesson } from "../../lib/types";

export const minimumRemoveToMakeValidParentheses: Lesson = {
  question: 1249,
  statement:
    "Given a string `s` of `'('`, `')'` and lowercase English letters, remove the minimum number of parentheses so the resulting string is valid, and return it. A parentheses string is valid if every `')'` has a matching `'('` before it and every `'('` has a matching `')'` after it. Any valid result is accepted.",
  example: {
    input: 's = "lee(t(c)o)de)"',
    output: '"lee(t(c)o)de"',
    explanation:
      'Deleting the final unmatched ")" is enough. Dropping all parentheses ("leetcode") is also accepted.',
  },
  tags: ["String", "Stack", "Parentheses"],
  approaches: [
    {
      id: "delete-and-retry",
      name: "Delete and retry",
      tagline: "Scan, find one offending parenthesis, delete it, repeat until valid.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "chars = list(s)",
        "while True:",
        "    opens, bad = 0, -1",
        "    for i, ch in enumerate(chars):",
        "        if ch == '(': opens += 1",
        "        elif ch == ')' and opens == 0: bad = i; break",
        "        elif ch == ')': opens -= 1",
        "    if bad == -1 and opens == 0: return ''.join(chars)",
        "    if bad == -1: bad = index of the last '('",
        "    del chars[bad]",
      ],
      code: `def min_remove_to_make_valid(s):
    chars = list(s)
    while True:
        opens, bad = 0, -1
        for i, ch in enumerate(chars):
            if ch == '(':
                opens += 1
            elif ch == ')':
                if opens == 0:
                    bad = i
                    break
                opens -= 1
        if bad == -1 and opens == 0:
            return "".join(chars)
        if bad == -1:
            bad = len(chars) - 1 - chars[::-1].index('(')
        del chars[bad]`,
      steps: [
        {
          title: "Scan for the first mistake",
          body:
            "A string is valid exactly when, scanning left to right, `opens` never goes negative and ends at 0. So: make one full scan, find one offending character, delete it, and scan again.\n\nEvery deletion removes a parenthesis that could never be part of a valid string, so the result is minimal. Start with `opens = 0`, `bad = -1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "opens", value: "0" },
                { name: "bad", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "i = 3: ( → opens = 1",
          body: "An opening parenthesis creates one obligation: it must be closed later. `opens = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 5: ( → opens = 2",
          body: "Another opener, so `opens = 1 + 1 = 2`. Two obligations are now waiting for a `)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 3: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 7: ) → opens = 1",
          body: "A closer fulfils one obligation: `opens = 2 − 1 = 1`. One opener is still unclosed.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 5: "visited", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 9: ) → opens = 0",
          body: "The second closer empties the balance: `opens = 1 − 1 = 0`. Everything seen so far is balanced.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 7: "visited", 9: "active" },
              pointers: [{ name: "i", index: 9 }],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "i = 12: ) with nothing to close",
          body:
            "Here the scan hits a `)` while `opens` is already 0 - there is no earlier unclosed `(` for it. Matching it anyway would drive the balance to `0 − 1 = −1`, which is impossible in a valid string.\n\nSo this index is recorded as `bad`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 9: "visited", 12: "compare" },
              pointers: [{ name: "i", index: 12 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "1",
              result: "−1",
              verdict: "too-small",
              verdictText: "no ( left to match",
            },
            { kind: "vars", items: [{ name: "bad", value: "12", state: "active" }] },
          ],
        },
        {
          title: "Delete index 12",
          body:
            "`del chars[bad]` removes the offending `)`. The string is now `lee(t(c)o)de` and the loop starts a fresh scan.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 12: "out" },
              caption: "index 12 removed",
            },
            { kind: "vars", items: [{ name: "chars", value: "lee(t(c)o)de" }] },
          ],
        },
        {
          title: "Rescan → valid, return",
          body:
            "The second scan sees `opens` go 1, 2, 1, 0 with no offending `)` and no leftover `(`, so `bad == -1 and opens == 0` and the string is returned.\n\nThis example needs one deletion; a string like `a)b(c)d(e(f` would need several rounds.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 3: "found", 5: "found", 7: "found", 9: "found", 12: "out" },
            },
            { kind: "answer", label: "return", value: "lee(t(c)o)de", sub: "one deletion was enough" },
          ],
        },
      ],
    },
    {
      id: "stack-of-indices",
      name: "Stack of indices",
      tagline: "Push every ( index; a ) either pops one or marks itself bad.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack, bad = [], set()",
        "for i, ch in s:",
        "    if ch == '(': stack.append(i)",
        "    elif ch == ')':",
        "        if stack: stack.pop()",
        "        else: bad.add(i)",
        "bad.update(stack)",
        "return ''.join(ch for i, ch in enumerate(s) if i not in bad)",
      ],
      code: `def min_remove_to_make_valid(s):
    stack, bad = [], set()
    for i, ch in enumerate(s):
        if ch == '(':
            stack.append(i)
        elif ch == ')':
            if stack:
                stack.pop()
            else:
                bad.add(i)
    bad.update(stack)
    return "".join(ch for i, ch in enumerate(s) if i not in bad)`,
      steps: [
        {
          title: "Collect indices, not characters",
          body:
            "Instead of deleting while scanning, keep the *indices* of openers waiting for a closer in `stack`, and the indices that must be removed in `bad`.\n\nAt the end, one rebuild drops everything in `bad` - no repeated scans.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack of ( indices", items: [], topLabel: "top" },
            { kind: "hash", label: "bad", entries: [], emptyHint: "none yet" },
          ],
        },
        {
          title: "i = 3: push 3",
          body: "An opener is stored with its index: `stack = [3]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "stack", label: "stack of ( indices", items: [{ value: "3", state: "active" }], topLabel: "top" },
            { kind: "hash", label: "bad", entries: [], emptyHint: "none yet" },
          ],
        },
        {
          title: "i = 5: push 5",
          body: "Second opener: `stack = [3, 5]`, newest on top.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 3: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack of ( indices",
              items: [{ value: "3" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            { kind: "hash", label: "bad", entries: [], emptyHint: "none yet" },
          ],
        },
        {
          title: "i = 7: ) needs a partner",
          body:
            "Before deciding anything, look at what a `)` can match: only the most recent unclosed opener, which is the top of the stack - index 5.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 5: "compare", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "stack",
              label: "stack of ( indices",
              items: [{ value: "3" }, { value: "5", state: "compare" }],
              topLabel: "top = 5",
            },
            { kind: "hash", label: "bad", entries: [], emptyHint: "none yet" },
          ],
        },
        {
          title: "Pop 5 - they match",
          body: "The `)` at 7 closes the `(` at 5, so that index leaves the stack: `stack = [3]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 5: "found", 7: "found" },
              pointers: [{ name: "i", index: 7 }],
              connectors: [{ from: 5, to: 7, label: "match", tone: "mint" }],
            },
            { kind: "stack", label: "stack of ( indices", items: [{ value: "3" }], topLabel: "top" },
            { kind: "hash", label: "bad", entries: [], emptyHint: "none yet" },
          ],
        },
        {
          title: "i = 9: top is 3 → pop",
          body: "Same story: the `)` at 9 closes the `(` at 3, the only one left. `stack` becomes empty.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 3: "found", 5: "muted", 7: "muted", 9: "found" },
              pointers: [{ name: "i", index: 9 }],
              connectors: [{ from: 3, to: 9, label: "match", tone: "mint" }],
            },
            { kind: "stack", label: "stack of ( indices", items: [], topLabel: "top" },
            { kind: "hash", label: "bad", entries: [], emptyHint: "none yet" },
          ],
        },
        {
          title: "i = 12: nothing to pop → bad",
          body:
            "The stack is empty, so this `)` has no opener to pair with. It is added to `bad` instead of being popped.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 12: "active" },
              pointers: [{ name: "i", index: 12 }],
            },
            { kind: "stack", label: "stack of ( indices", items: [], topLabel: "empty - no partner" },
            { kind: "hash", label: "bad", entries: [{ key: "12", value: "unmatched ')'", state: "new" }] },
          ],
        },
        {
          title: "Rebuild without the bad indices",
          body:
            "After the loop, `bad.update(stack)` adds any opener that never got closed - here the stack is empty, so `bad = {12}`. One pass then keeps every index not in `bad`.\n\nUnlike the brute force, each character is scanned a constant number of times.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 12: "out", 3: "visited", 5: "visited", 7: "visited", 9: "visited" },
            },
            { kind: "hash", label: "bad (final)", entries: [{ key: "12", value: "unmatched ')'" }] },
            { kind: "answer", label: "return", value: "lee(t(c)o)de", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pass-balance",
      name: "Two-pass balance",
      tagline: "One counter left → right kills stray ), a reversed pass kills leftover (.",
      time: "O(n)",
      space: "O(n) for the output",
      pseudocode: [
        "result = list(s)",
        "count = 0",
        "for i, ch in result:            # pass 1: left → right",
        "    if ch == '(': count += 1",
        "    elif ch == ')' and count: count -= 1",
        "    elif ch == ')': result[i] = ''",
        "if count:                       # pass 2: right → left",
        "    delete the last count '(' ",
        "return ''.join(result)",
      ],
      code: `def min_remove_to_make_valid(s):
    result = list(s)
    count = 0
    for i, ch in enumerate(result):
        if ch == '(':
            count += 1
        elif ch == ')':
            if count:
                count -= 1
            else:
                result[i] = ""
    if count:
        for i in reversed(range(len(result))):
            if result[i] == '(':
                result[i] = ""
                count -= 1
                if count == 0:
                    break
    return "".join(result)`,
      steps: [
        {
          title: "One counter for the whole string",
          body:
            "Scanning left to right, `count` is the number of openers still waiting for a closer. A `)` is kept only if `count > 0`; otherwise it has no partner and is deleted on the spot.\n\nAfter this pass every remaining `)` is matched - only some `(` may be left over.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "i = 3: ( → count = 1",
          body: "An opener adds one waiting obligation: `0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 5: ( → count = 2",
          body: "Second opener: `1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 3: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 7: ) → count = 1",
          body: "The closer uses one obligation: `2 − 1 = 1`. The `)` stays.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 5: "visited", 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 9: ) → count = 0",
          body: "Again: `1 − 1 = 0`. All openers so far are closed.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 7: "visited", 9: "active" },
              pointers: [{ name: "i", index: 9 }],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "i = 12: count is 0 → delete",
          body:
            "The check `if count:` fails (count is 0), so this `)` has no opener and is blanked out.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 12: "out" },
              pointers: [{ name: "i", index: 12 }],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "result[12]", value: "''" }] },
          ],
        },
        {
          title: "Pass 2: count = 0, nothing to do",
          body:
            "Any `(` still waiting would be removed by scanning from the right, deleting the last `count` openers. Here `count` ended at 0, so the whole pass is skipped.\n\nFor `a(b(c)d` the counter would end at 1 and the reversed pass would delete the last `(`, giving `a(bc)d`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 12: "out" },
              pointers: [{ name: "i", index: 12, tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Return the joined string",
          body:
            "Joining the cells gives `lee(t(c)o)de`. Each character was looked at a constant number of times, so the whole thing is O(n) - and the only extra memory is the output itself.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["l", "e", "e", "(", "t", "(", "c", ")", "o", ")", "d", "e", ")"],
              states: { 3: "found", 5: "found", 7: "found", 9: "found", 12: "out" },
            },
            { kind: "answer", label: "return", value: "lee(t(c)o)de", sub: "O(n) time · O(n) output" },
          ],
        },
      ],
    },
  ],
};
