import type { Lesson } from "../../lib/types";

export const goalParserInterpretation: Lesson = {
  question: 1678,
  statement:
    "You own a Goal Parser that interprets the string `command`. It is built from three tokens: `G` becomes `G`, `()` becomes `o`, and `(al)` becomes `al`. Return the interpreted string.",
  example: {
    input: 'command = "G()(al)"',
    output: '"Goal"',
    explanation: 'G stays G, () becomes o, and (al) becomes al: "G" + "o" + "al" = "Goal".',
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "replace",
      name: "Replace substrings",
      tagline: "The most literal reading: swap every () for o and every (al) for al - G needs no work.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'command = command.replace("()", "o")',
        'command = command.replace("(al)", "al")',
        "return command",
      ],
      code: `def interpret(command):
    command = command.replace("()", "o")
    command = command.replace("(al)", "al")
    return command`,
      steps: [
        {
          title: 'Start: command = "G()(al)"',
          body:
            "Every token in the string is one of `G`, `()` or `(al)`. So the whole interpretation is just two substitutions - `G` is already the final character and needs no rule.\n\nRead the command as characters first: `G ( ) ( a l`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
            },
            {
              kind: "vars",
              items: [
                { name: "command", value: '"G()(al)"' },
                { name: "len", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Spot the () token at 1-2",
          body:
            "Scan for the two-character pattern `()`. It sits at indexes 1 and 2 - the cell pair connected by the arc.\n\nNothing changes yet; we only locate it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
              connectors: [{ from: 1, to: 2, label: "()", tone: "amber" }],
            },
          ],
        },
        {
          title: 'Replace → "Go(al)"',
          body:
            '`replace("()", "o")` turns the pair into a single `o`, so the string shrinks from 6 characters to 5: `"Go(al)"`.\n\nThe `G` is untouched - it never matches either pattern.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "command after replace",
              chars: true,
              values: ["G", "o", "(", "a", "l"],
              states: { 1: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "command", value: '"Go(al)"', state: "new" }],
            },
          ],
        },
        {
          title: "Spot the (al) token at 2-4",
          body:
            "Now look for `(al)`. It occupies indexes 2, 3 and 4 of the new string - exactly the last three cells.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "o", "(", "a", "l"],
              states: { 2: "compare", 3: "compare", 4: "compare" },
              window: { from: 2, to: 4 },
              connectors: [{ from: 2, to: 4, label: "(al)", tone: "amber" }],
            },
          ],
        },
        {
          title: 'Replace → "Goal"',
          body:
            'The second replace swaps `(al)` for `al`: `"Go(al)"` becomes `"Goal"`.\n\nAll three tokens are now interpreted and the string has length 4.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "command after replace",
              chars: true,
              values: ["G", "o", "a", "l"],
              states: { 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "command", value: '"Goal"', state: "new" }],
            },
          ],
        },
        {
          title: "Return Goal",
          body:
            "Nothing is left to interpret, so return the string. Two passes over the text - simple, and each `replace` is linear in the length of the string.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["G", "o", "a", "l"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"Goal"', sub: 'from "G()(al)"' },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack parser",
      tagline: "Push characters; when a ) arrives, pop the token back to its ( and rewrite it. A general tokenizer.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for c in command:",
        "    if c != ')': stack.append(c)",
        "    else:",
        "        token = ''",
        "        while stack[-1] != '(': token = stack.pop() + token",
        "        stack.pop()                 # drop '('",
        "        stack.append('o' if token == '' else 'al')",
        "return ''.join(stack)",
      ],
      code: `def interpret(command):
    stack = []
    for c in command:
        if c != ')':
            stack.append(c)
        else:
            token = ''
            while stack[-1] != '(':
                token = stack.pop() + token
            stack.pop()
            stack.append('o' if token == '' else 'al')
    return ''.join(stack)`,
      steps: [
        {
          title: "c = G → push",
          body:
            "The stack holds the output-so-far, with unfinished tokens still open. `G` is a complete token by itself, so it is simply pushed.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "G", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "c = ( → push",
          body:
            "An opener is not a token yet, but it marks where the next token starts - so push it too and keep reading.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 1: "active" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "G" }, { value: "(", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "c = ) → token starts empty",
          body:
            "A closer triggers a rewrite. Set `token = ''`, then peek at the top: it is `(`, so the while loop does not run at all - there is nothing between the parentheses.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 2: "active" },
              pointers: [{ name: "c", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "G" }, { value: "(", state: "compare" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "token", value: '""' }] },
          ],
        },
        {
          title: "Drop the (",
          body:
            "The opener has done its job of delimiting the token, so pop it. The stack is back to `[G]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 2: "visited" },
              pointers: [{ name: "c", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "G" }], topLabel: "top" },
          ],
        },
        {
          title: "Empty token → push o",
          body:
            "`token == ''` means we saw `()`, whose meaning is `o`. Push it - the output so far is `Go`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "c", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "G" }, { value: "o", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "c = ( → push",
          body: "The next token begins: push the opener and continue.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 3: "active" },
              pointers: [{ name: "c", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "G" }, { value: "o" }, { value: "(", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "c = a → push",
          body: "Plain characters are pushed as they are - they will be popped back into the token.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 4: "active" },
              pointers: [{ name: "c", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "G" }, { value: "o" }, { value: "(" }, { value: "a", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "c = l → push",
          body: "One more character on the stack. The closer is next.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 5: "active" },
              pointers: [{ name: "c", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "G" },
                { value: "o" },
                { value: "(" },
                { value: "a" },
                { value: "l", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "c = ) → pop l then a",
          body:
            "Now the while loop really runs: pop `l`, prepend it, pop `a`, prepend it → `token = 'al'`. The next top is `(`, so the loop stops.\n\nPrepending keeps the characters in their original order.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "c", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "G" }, { value: "o" }, { value: "(", state: "compare" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "token", value: '"al"', state: "new" }] },
          ],
        },
        {
          title: "Drop the (",
          body: "Same cleanup as before: the delimiter is popped, leaving the finished output prefix `Go`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "c", index: 5 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "G" }, { value: "o" }], topLabel: "top" },
          ],
        },
        {
          title: "Non-empty token → push al",
          body:
            "`token != ''` means we saw `(al)`, whose meaning is `al`. Push it: the stack now spells `Goal` bottom-to-top.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "G" }, { value: "o" }, { value: "al", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Join the stack → Goal",
          body:
            "The input is exhausted, so join the stack from bottom to top. Every token was rewritten exactly once.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: '"Goal"', sub: '"".join(["G", "o", "al"])' }],
        },
      ],
    },
    {
      id: "single-scan",
      name: "Single scan",
      tagline: "One index i, three branches: G, (), or (al). Append the meaning and jump over the token.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result, i = [], 0",
        "while i < len(command):",
        "    if command[i] == 'G':",
        "        result.append('G'); i += 1",
        "    elif command[i] == '(' and command[i+1] == ')':",
        "        result.append('o'); i += 2",
        '    else:                      # must be "(al)"',
        "        result.append('al'); i += 4",
        "return ''.join(result)",
      ],
      code: `def interpret(command):
    result, i = [], 0
    while i < len(command):
        if command[i] == 'G':
            result.append('G')
            i += 1
        elif command[i] == '(' and command[i + 1] == ')':
            result.append('o')
            i += 2
        else:
            result.append('al')
            i += 4
    return ''.join(result)`,
      steps: [
        {
          title: "Set up: result = [], i = 0",
          body:
            "Instead of building tokens and rewriting them, read the command left to right and decide at each position which token starts there.\n\n`result` collects the output pieces, `i` is the reading position.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[]" },
                { name: "i", value: "0" },
                { name: "len(command)", value: "6" },
              ],
            },
          ],
        },
        {
          title: "i = 0: command[0] is G",
          body:
            "Check the first branch: `command[0] == 'G'`. It matches, so this token is a single character.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "command[0]", value: "'G'", state: "active" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Append G, i = 1",
          body:
            "`result` becomes `['G']` and `i` advances by 1, landing on the opener.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "['G']", state: "new" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: the next two chars are ()",
          body:
            "`command[1] == '('` and `command[2] == ')'` - both halves of the second branch are true. The window covers exactly those two cells.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "command[1]", value: "'('", state: "active" },
                { name: "command[2]", value: "')'", state: "active" },
                { name: "result", value: "['G']" },
              ],
            },
          ],
        },
        {
          title: "Append o, i = 3",
          body:
            "The token `()` means `o`, so append it and jump **two** cells: `i` moves from 1 to 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "['G', 'o']", state: "new" },
                { name: "i", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 3: ( followed by a → not ()",
          body:
            "At `i = 3`: `command[3] == '('` is true, but `command[4] == 'a'`, not `')'`. The `()` branch fails.\n\nSince the input is guaranteed valid, the only remaining token is `(al)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 3: "compare", 4: "compare" },
              window: { from: 3, to: 4 },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "command[3]", value: "'('", state: "active" },
                { name: "command[4]", value: "'a'", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Else: append al, i = 7",
          body:
            "The `(al)` token spans index 3 to 5, so append `al` and jump **four** cells: `i` becomes 7, which is exactly `len(command)`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 3: "found", 4: "found", 5: "found" },
              window: { from: 3, to: 5 },
              pointers: [{ name: "i (token start)", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "['G', 'o', 'al']", state: "new" },
                { name: "i", value: "7" },
              ],
            },
          ],
        },
        {
          title: "i = 7 = len → stop",
          body:
            "The while condition `i < len(command)` is now false (7 < 6 is false), so the loop ends. Every character was read exactly once.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "command",
              chars: true,
              values: ["G", "(", ")", "(", "a", "l"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "7", state: "active" },
                { name: "len(command)", value: "6" },
                { name: "i < len", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Join the pieces: Goal",
          body:
            "`''.join(['G', 'o', 'al'])` is `Goal`. No token is ever re-read and nothing extra is stored beyond the output.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["G", "o", "al"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"Goal"', sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
