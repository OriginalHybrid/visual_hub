import type { Lesson } from "../../lib/types";

// The canonical LeetCode example, one cell per character.
const CHARS = [
  "(", "1", "+", "(", "2", "*", "3", ")", "+", "(", "(", "8", ")", "/", "4", ")", ")", "+", "1",
];

export const maxNestingDepthOfParentheses: Lesson = {
  question: 1614,
  statement:
    "Given a valid parentheses string `s` - made of `(`, `)` and other characters such as digits and operators - return its nesting depth: the maximum number of parentheses that are open at the same time. The string is valid, so the depth returns to 0 at the end.",
  example: {
    input: 's = "(1+(2*3)+((8)/4))+1"',
    output: "3",
    explanation: "By the time we reach 8 three parentheses are open - the outer one and the two just before 8.",
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "prefix-recount",
      name: "Recount every prefix",
      tagline:
        "The depth at a cut is just openers minus closers in that prefix - so recount it for every cut.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for end in 0 .. len(s):",
        "    prefix = s[:end]",
        "    depth = prefix.count('(') - prefix.count(')')",
        "    best = max(best, depth)",
        "return best",
      ],
      code: `def max_depth(s):
    best = 0
    for end in range(len(s) + 1):
        prefix = s[:end]
        depth = prefix.count('(') - prefix.count(')')
        best = max(best, depth)
    return best`,
      steps: [
        {
          title: "Depth = balance of a prefix",
          body:
            "If we cut the string after `end` characters, the number of open parentheses at that cut is `#(` minus `#)` in the prefix.\n\nThe nesting depth is the maximum of that balance over every cut. The most literal version simply recounts each prefix from scratch.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: CHARS },
            { kind: "vars", items: [{ name: "end", value: "0" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: 'end = 1: prefix "("',
          body:
            'The prefix is just `(`: one opener, zero closers, so `1 - 0 = 1`. `best` becomes 1.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "depth", left: "1", op: "−", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: 'end = 4: prefix "(1+("',
          body:
            "Two openers so far and no closer: `2 - 0 = 2`. A new maximum.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 3: "active" },
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "depth", left: "2", op: "−", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: 'end = 8: prefix "(1+(2*3)"',
          body:
            "Now a closer is inside the prefix: `2 - 1 = 1`. The balance dropped, so `best` stays 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 7: "compare" },
              window: { from: 0, to: 7 },
            },
            { kind: "calc", label: "depth", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: 'end = 11: prefix "(1+(2*3)+((',
          body:
            "Four openers and one closer give `4 - 1 = 3` - the deepest cut, inside `((8)`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 9: "visited", 10: "active" },
              window: { from: 0, to: 10 },
            },
            { kind: "calc", label: "depth", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "end = 19: the whole string",
          body:
            "The full string is balanced: `4 - 4 = 0`. Every later cut only shrinks the balance, so nothing beats 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 18: "active" },
              window: { from: 0, to: 18 },
            },
            { kind: "calc", label: "depth", left: "4", op: "−", right: "4", result: "0" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The maximum balance over all prefixes is 3, the nesting depth.\n\nThis is correct but wasteful: every cut rescans its whole prefix, which adds up to O(n²) character visits.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The cost",
            text: "For a string of length n the prefixes have 1 + 2 + ... + n = n(n+1)/2 characters in total - quadratic work for a linear question.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 10: "found" },
              caption: "the deepest cut: index 10, right after the second ( before 8",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack of openers",
      tagline: "Push every ( and pop on ) - the stack size is exactly the current depth.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack, best = [], 0",
        "for c in s:",
        "    if c == '(':",
        "        stack.append(c)",
        "        best = max(best, len(stack))",
        "    elif c == ')':",
        "        stack.pop()",
        "return best",
      ],
      code: `def max_depth(s):
    stack, best = [], 0
    for c in s:
        if c == '(':
            stack.append(c)
            best = max(best, len(stack))
        elif c == ')':
            stack.pop()
    return best`,
      steps: [
        {
          title: "Empty stack, best = 0",
          body:
            "The stack will hold exactly the parentheses that are currently open, so its size is the depth. Start empty at index 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: CHARS, states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "stack", label: "open", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 0: push ( → depth 1",
          body:
            "An opener arrives, so push it. The stack now has one item and `best` becomes 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "stack", label: "open", items: [{ value: "(", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 3: push ( → depth 2",
          body:
            "Digits and operators are ignored - only parentheses touch the stack. The second opener makes depth 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "stack",
              label: "open",
              items: [{ value: "(" }, { value: "(", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 7: pop ) → depth 1",
          body:
            "A closer matches the most recent opener, so pop. The stack shrinks back to one item.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 7: "compare" },
              pointers: [{ name: "i", index: 7 }],
              window: { from: 0, to: 7 },
            },
            { kind: "stack", label: "open", items: [{ value: "(", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 9: push ( → depth 2",
          body:
            "A new group starts after the `+`. Push again - two openers are on the stack.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 9: "active" },
              pointers: [{ name: "i", index: 9 }],
              window: { from: 0, to: 9 },
            },
            {
              kind: "stack",
              label: "open",
              items: [{ value: "(" }, { value: "(", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 10: push ( → depth 3",
          body:
            "The double opener `((` before 8 stacks a third parenthesis. Depth 3 is a new maximum.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 10: "active" },
              pointers: [{ name: "i", index: 10 }],
              window: { from: 0, to: 10 },
            },
            {
              kind: "stack",
              label: "open",
              items: [{ value: "(" }, { value: "(" }, { value: "(", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "i = 12: pop ) → depth 2",
          body:
            "The `)` right after 8 closes the innermost group. Pop - depth 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 12: "compare" },
              pointers: [{ name: "i", index: 12 }],
              window: { from: 0, to: 12 },
            },
            {
              kind: "stack",
              label: "open",
              items: [{ value: "(" }, { value: "(", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 15: pop ) → depth 1",
          body:
            "The closer after `/4` pops the group that started at index 9.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 15: "compare" },
              pointers: [{ name: "i", index: 15 }],
              window: { from: 0, to: 15 },
            },
            { kind: "stack", label: "open", items: [{ value: "(", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 16: pop ) → depth 0",
          body:
            "The last closer closes the outermost parenthesis. The stack is empty again, as a valid string guarantees.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 16: "compare" },
              pointers: [{ name: "i", index: 16 }],
              window: { from: 0, to: 16 },
            },
            { kind: "stack", label: "open", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The largest stack size ever observed was 3. Each character was pushed or popped at most once, so the scan is linear.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "counter",
      name: "Depth counter",
      tagline: "A stack only ever needs its size - so keep an integer instead of the stack.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "depth = best = 0",
        "for c in s:",
        "    if c == '(':",
        "        depth += 1",
        "        best = max(best, depth)",
        "    elif c == ')':",
        "        depth -= 1",
        "return best",
      ],
      code: `def max_depth(s):
    depth = best = 0
    for c in s:
        if c == '(':
            depth += 1
            best = max(best, depth)
        elif c == ')':
            depth -= 1
    return best`,
      steps: [
        {
          title: "depth = 0, best = 0",
          body:
            "We never need the actual parentheses on the stack - only how many there are. Keep one integer `depth` and the record `best`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: CHARS, states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "vars", items: [{ name: "depth", value: "0" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 0: ( → depth 1",
          body: "One opener: `depth = 1`, and `best` follows to 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "depth", value: "1", state: "active" }, { name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 3: ( → depth 2",
          body: "The second opener raises the depth to 2 - the digits and `+` in between changed nothing.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "depth", value: "2", state: "active" }, { name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 7: ) → depth 1",
          body: "A closer lowers the depth: `2 - 1 = 1`. `best` is untouched.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 7: "compare" },
              pointers: [{ name: "i", index: 7 }],
              window: { from: 0, to: 7 },
            },
            { kind: "vars", items: [{ name: "depth", value: "1", state: "active" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 9: ( → depth 2",
          body: "A new group opens after the `+`, bringing the depth back to 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 9: "active" },
              pointers: [{ name: "i", index: 9 }],
              window: { from: 0, to: 9 },
            },
            { kind: "vars", items: [{ name: "depth", value: "2", state: "active" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 10: ( → depth 3",
          body:
            "The second `(` of `((8)` makes three open parentheses. `depth = 3` beats `best = 2`, so `best` becomes 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 10: "active" },
              pointers: [{ name: "i", index: 10 }],
              window: { from: 0, to: 10 },
            },
            { kind: "vars", items: [{ name: "depth", value: "3", state: "active" }, { name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "i = 12: ) → depth 2",
          body: "Leaving `(8)` closes one parenthesis: `depth = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 12: "compare" },
              pointers: [{ name: "i", index: 12 }],
              window: { from: 0, to: 12 },
            },
            { kind: "vars", items: [{ name: "depth", value: "2", state: "active" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 15: ) → depth 1",
          body: "After `/4` the group closes: `depth = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 15: "compare" },
              pointers: [{ name: "i", index: 15 }],
              window: { from: 0, to: 15 },
            },
            { kind: "vars", items: [{ name: "depth", value: "1", state: "active" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 16: ) → depth 0",
          body: "The final closer empties the nesting: `depth = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: CHARS,
              states: { 16: "compare" },
              pointers: [{ name: "i", index: 16 }],
              window: { from: 0, to: 16 },
            },
            { kind: "vars", items: [{ name: "depth", value: "0", state: "muted" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The maximum depth seen was 3. One pass, two integers - the optimal approach.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
