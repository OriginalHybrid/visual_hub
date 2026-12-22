import type { Lesson } from "../../lib/types";

export const reverseSubstringsBetweenEachPairOfParentheses: Lesson = {
  question: 1190,
  statement:
    "Given a string `s` of lowercase letters and parentheses, reverse the substring inside every matching pair of parentheses, innermost first, and return the string without any parentheses.",
  example: {
    input: 's = "(u(love)i)"',
    output: '"iloveu"',
    explanation:
      'The pair around "love" reverses it to "evol", giving "(uevoli)"; the outer pair then reverses that to "iloveu". A flat pair like "(abcd)" simply becomes "dcba".',
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "innermost-pair",
      name: "Reverse the innermost pair",
      tagline: "Find a bracket pair with no brackets inside, flip its content, delete the brackets, repeat.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        'while "(" in s:',
        '    open_i = s.rindex("(")',
        '    close_i = s.index(")", open_i)',
        "    inner = s[open_i + 1:close_i][::-1]",
        "    s = s[:open_i] + inner + s[close_i + 1:]",
        "return s",
      ],
      code: `def reverse_parentheses(s):
    while "(" in s:
        open_i = s.rindex("(")
        close_i = s.index(")", open_i)
        inner = s[open_i + 1:close_i][::-1]
        s = s[:open_i] + inner + s[close_i + 1:]
    return s`,
      steps: [
        {
          title: "Innermost pair first",
          body:
            "The problem says innermost pairs reverse first. The innermost `(` is simply the last `(` in the string - everything after it has no unclosed bracket inside.\n\n`s.rindex('(')` finds it: index 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 2: "active" },
              pointers: [{ name: "open", index: 2 }],
            },
            {
              kind: "vars",
              items: [{ name: "open_i", value: "2", state: "active" }],
            },
          ],
        },
        {
          title: "Partner: first ) after it",
          body:
            "From the open bracket, the first `)` must be its partner - there is no other bracket in between. `s.index(')', 2)` returns 7.\n\nThe span `(love)` is now fully identified: pair (2, 7).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 2: "active", 7: "active" },
              pointers: [
                { name: "open", index: 2 },
                { name: "close", index: 7, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 7, label: "innermost pair", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "open_i", value: "2" },
                { name: "close_i", value: "7", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Slice inside: love",
          body:
            "The content is `s[open_i + 1:close_i]` = `s[3:7]` = `love` - four letters, brackets excluded.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
              window: { from: 3, to: 6 },
              pointers: [
                { name: "open", index: 2 },
                { name: "close", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "inner",
              chars: true,
              values: ["l", "o", "v", "e"],
            },
          ],
        },
        {
          title: "Reverse it: evol",
          body:
            "`[::-1]` flips the slice: `love` → `evol`. Nothing in `s` has changed yet - this is the value we are about to splice in.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "inner",
              chars: true,
              values: ["l", "o", "v", "e"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "array",
              label: "inner[::-1]",
              chars: true,
              values: ["e", "v", "o", "l"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "inner", value: "evol", state: "new" }],
            },
          ],
        },
        {
          title: "Splice: s becomes (uevoli)",
          body:
            "Replace the whole span `(love)` with `evol`: `s[:2] + evol + s[8:]` = `(u` + `evol` + `i)` = `(uevoli)`.\n\nBoth brackets disappeared, and a `(` remains, so the while loop repeats.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s (rebuilt)",
              chars: true,
              values: ["(", "u", "e", "v", "o", "l", "i", ")"],
              states: { 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: "the spliced-in reversal",
            },
            {
              kind: "vars",
              items: [{ name: "s", value: "(uevoli)", state: "new" }],
            },
          ],
        },
        {
          title: "Next pair: ( at 0",
          body:
            "One `(` is left, so the loop runs again. `s.rindex('(')` now returns 0 - the outermost pair.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "e", "v", "o", "l", "i", ")"],
              states: { 0: "active" },
              pointers: [{ name: "open", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "open_i", value: "0", state: "active" }],
            },
          ],
        },
        {
          title: "Its partner: ) at 7",
          body:
            "The first `)` after index 0 is at index 7. Inside sits `uevoli` - the reversed `love` merged with `u` and `i`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "e", "v", "o", "l", "i", ")"],
              states: { 0: "active", 7: "active" },
              pointers: [
                { name: "open", index: 0 },
                { name: "close", index: 7, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 7, label: "outer pair", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "open_i", value: "0" },
                { name: "close_i", value: "7", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Reverse uevoli → iloveu",
          body:
            "Slice and flip: `uevoli` → `iloveu`. Notice that `love` is back in its original order - it was reversed twice, and two reversals cancel.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "inner",
              chars: true,
              values: ["u", "e", "v", "o", "l", "i"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "array",
              label: "inner[::-1]",
              chars: true,
              values: ["i", "l", "o", "v", "e", "u"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Splice again: iloveu",
          body:
            "`s[:0] + iloveu + s[8:]` = `iloveu`. No `(` is left, so the while condition fails.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s (rebuilt)",
              chars: true,
              values: ["i", "l", "o", "v", "e", "u"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "s", value: "iloveu", state: "new" }],
            },
          ],
        },
        {
          title: "Return iloveu",
          body:
            "No brackets remain, so return `s` = `iloveu`.\n\nEach round scans and rebuilds the whole string, and there can be O(n) rounds - that is the O(n²) cost.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Repeated full rebuilds",
            text: "Deeply nested input like ((((a)))) reverses almost the whole string once per pair, so the work grows quadratically.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "iloveu",
              sub: "flat pairs like (abcd) → dcba work the same way",
            },
          ],
        },
      ],
    },
    {
      id: "stack-of-buffers",
      name: "Stack of strings",
      tagline: "Every ( opens a fresh buffer; every ) reverses the top buffer into the one below.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        'stack = [""]',
        "for c in s:",
        '    if c == "(": stack.append("")',
        '    elif c == ")":',
        "        top = stack.pop()[::-1]",
        "        stack[-1] += top",
        "    else: stack[-1] += c",
        "return stack[0]",
      ],
      code: `def reverse_parentheses(s):
    stack = [""]
    for c in s:
        if c == "(":
            stack.append("")
        elif c == ")":
            top = stack.pop()[::-1]
            stack[-1] += top
        else:
            stack[-1] += c
    return stack[0]`,
      steps: [
        {
          title: "Start with one empty buffer",
          body:
            "Think of the stack as nested buffers. The bottom buffer will collect the final answer; every `(` opens a new buffer for its contents.\n\nAt the start there is exactly one empty buffer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
            },
            {
              kind: "stack",
              label: "buffers",
              items: [{ value: '""', state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "( at 0 → push a buffer",
          body:
            "An opening bracket says: whatever comes next belongs to a fresh buffer that must be reversed when the bracket closes. Push an empty string.\n\nThe stack now holds two empty buffers.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 0: "active" },
            },
            {
              kind: "stack",
              label: "buffers",
              items: [{ value: '""' }, { value: '""', state: "active" }],
              topLabel: "top (new)",
            },
          ],
        },
        {
          title: "u → append to the top buffer",
          body:
            "A plain letter is appended to the top buffer: it grows from empty to `u`. The bottom buffer is untouched.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "stack",
              label: "buffers",
              items: [{ value: '""' }, { value: "u", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "( at 2 → push again",
          body:
            "A second `(` means nesting: push another empty buffer. Letters inside it will belong to this new top buffer.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 1: "visited", 2: "active" },
            },
            {
              kind: "stack",
              label: "buffers",
              items: [{ value: '""' }, { value: "u" }, { value: '""', state: "active" }],
              topLabel: "top (new)",
            },
          ],
        },
        {
          title: "love fills the top buffer",
          body:
            "The four letters at indices 3-6 append one by one: the top buffer becomes `love`, while `u` waits below it.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "stack",
              label: "buffers",
              items: [{ value: '""' }, { value: "u" }, { value: "love", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: ") at 7 → pop and reverse",
          body:
            "A closing bracket first pops the top buffer - `love` leaves the stack. Then it reverses it: `love` → `evol`.\n\nNothing is merged yet; the reversed text waits in `top`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 7: "active" },
            },
            {
              kind: "stack",
              label: "buffers",
              items: [{ value: '""' }, { value: "u", state: "active" }],
              topLabel: "top after pop",
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "love" },
                { name: "reversed", value: "evol", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Merge: u + evol = uevol",
          body:
            "`stack[-1] += top` appends the reversed buffer to the buffer below: `u` + `evol` = `uevol`.\n\nThe brackets themselves vanish - their only job was to trigger this reversal.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 7: "visited" },
            },
            {
              kind: "stack",
              label: "buffers",
              items: [{ value: '""' }, { value: "uevol", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "u", op: "+", right: "evol", result: "uevol" },
          ],
        },
        {
          title: "i → append",
          body: "The letter `i` at index 8 is appended to the top buffer: `uevol` becomes `uevoli`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 8: "active" },
            },
            {
              kind: "stack",
              label: "buffers",
              items: [{ value: '""' }, { value: "uevoli", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: ") at 9 → pop and reverse",
          body:
            "The last `)` pops `uevoli` and reverses it: `uevoli` → `iloveu`. The stack is back to a single buffer.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 9: "active" },
            },
            {
              kind: "stack",
              label: "buffers",
              items: [{ value: '""' }],
              topLabel: "top after pop",
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "uevoli" },
                { name: "reversed", value: "iloveu", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Merge and return iloveu",
          body:
            "The reversed buffer is merged into the bottom one, and the loop is over: `stack[0]` is the only buffer left, so return `iloveu`.\n\nWhy nesting works: an outer pair reverses everything again, so two reversals cancel and the inner text lands back in order.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "buffers (final)",
              items: [{ value: "iloveu", state: "found" }],
              topLabel: "top and bottom",
            },
            {
              kind: "answer",
              label: "return",
              value: "iloveu",
              sub: "stack[0] after every bracket was processed",
            },
          ],
        },
      ],
    },
    {
      id: "matching-pairs-walk",
      name: "Matching pairs + direction walk",
      tagline: "Precompute each bracket's partner, then walk once, teleporting across pairs and flipping direction.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack, jump = [], {}",
        "for i, c in enumerate(s):",
        '    if c == "(": stack.append(i)',
        '    elif c == ")":',
        "        j = stack.pop()",
        "        jump[i], jump[j] = j, i",
        "i, d, result = 0, 1, []",
        "while i < len(s):",
        "    if i in jump:",
        "        i = jump[i]",
        "        d = -d",
        "    else: result.append(s[i])",
        "    i += d",
        'return "".join(result)',
      ],
      code: `def reverse_parentheses(s):
    stack, jump = [], {}
    for i, c in enumerate(s):
        if c == "(":
            stack.append(i)
        elif c == ")":
            j = stack.pop()
            jump[i], jump[j] = j, i
    result = []
    i, d = 0, 1
    while i < len(s):
        if i in jump:
            i = jump[i]
            d = -d
        else:
            result.append(s[i])
        i += d
    return "".join(result)`,
      steps: [
        {
          title: "First pass: match brackets",
          body:
            "Walk `s` once with a stack of positions. `(` pushes its index; `)` pops the matching opener and records the jump in both directions: `jump[close] = open` and `jump[open] = close`.\n\nThis is bracket matching, but we keep the indices.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
            },
            { kind: "stack", label: "stack (indices)", items: [], topLabel: "top" },
            { kind: "hash", label: "jump", entries: [], emptyHint: "no pairs recorded yet" },
          ],
        },
        {
          title: "Push openers 0 and 2",
          body:
            "Index 0 is a `(`, then index 2 is another: both are pushed. The stack is newest-first, so 2 is on top and must close first.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 0: "visited", 2: "active" },
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "0" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "hash", label: "jump", entries: [], emptyHint: "no pairs recorded yet" },
          ],
        },
        {
          title: ") at 7 closes 2",
          body:
            "Pop the top of the stack: 2. Record both directions in `jump`: `jump[7] = 2` and `jump[2] = 7`.\n\nThe pair (2, 7) is now linked.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 2: "active", 7: "active" },
              connectors: [{ from: 2, to: 7, label: "jump", tone: "amber" }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "0" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "jump",
              entries: [
                { key: "2", value: "7", state: "new" },
                { key: "7", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: ") at 9 closes 0",
          body:
            "Pop 0 - the last opener. `jump[9] = 0` and `jump[0] = 9`.\n\nEvery bracket now has a partner, so the stack is empty and the first pass is done.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 0: "active", 9: "active" },
              connectors: [{ from: 0, to: 9, label: "jump", tone: "amber" }],
            },
            { kind: "stack", label: "stack (indices)", items: [], topLabel: "top" },
            {
              kind: "hash",
              label: "jump",
              entries: [
                { key: "0", value: "9", state: "new" },
                { key: "2", value: "7" },
                { key: "7", value: "2" },
                { key: "9", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second pass: i = 0, d = 1",
          body:
            "Reset `i = 0` and walk with a direction `d = 1` (rightward), collecting letters into `result`.\n\nThe trick: when the walk lands on a bracket it teleports to the partner and flips `d` - exactly a reversal of the enclosed text.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "d", value: "+1" },
                { name: "result", value: '""' },
              ],
            },
          ],
        },
        {
          title: "i = 0 is a bracket → jump to 9",
          body:
            "Look up the partner first: `jump[0] = 9`. Then move `i = 9` and flip the direction to `d = -1`.\n\nThe walk now goes leftwards - the content inside the pair is traversed backwards, which is the reversal. The loop's final `i += d` then moves to 8.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 9, label: "jump", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "jump",
              entries: [
                { key: "0", value: "9", state: "found" },
                { key: "2", value: "7" },
                { key: "7", value: "2" },
                { key: "9", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0 → 9" },
                { name: "d", value: "+1 → −1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 8: collect i",
          body:
            "With `i = 8` and `d = -1`, `s[8] = i` is a letter, so it is appended: `result = i`. Then `i += d` moves to 7.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 8: "active" },
              pointers: [{ name: "i", index: 8 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "i", state: "new" },
                { name: "next i", value: "7" },
              ],
            },
          ],
        },
        {
          title: "i = 7 → jump to 2, d = +1",
          body:
            "`jump[7] = 2`: teleport to 2 and flip to `d = +1`. The inner pair's letters will now be read forwards.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 7: "active" },
              pointers: [{ name: "i", index: 7 }],
              connectors: [{ from: 7, to: 2, label: "jump", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "jump",
              entries: [
                { key: "0", value: "9" },
                { key: "2", value: "7" },
                { key: "7", value: "2", state: "found" },
                { key: "9", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "7 → 2" },
                { name: "d", value: "−1 → +1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Read love forwards",
          body:
            "From `i = 3` to `i = 6` the letters `l o v e` are appended: `result = ilove`. At 7 the closing bracket is hit again.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "ilove", state: "new" },
                { name: "next i", value: "7" },
              ],
            },
          ],
        },
        {
          title: "i = 7 again → back to 2",
          body:
            "The same jump works in reverse: from 7 teleport to 2 and flip to `d = -1`. Now `i` moves left to 1, where `u` is appended - `result = iloveu`.\n\nOne pair, used as a two-way door.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 7, to: 2, label: "jump", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "iloveu", state: "found" },
                { name: "d", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "i = 0 jumps to 9 → done",
          body:
            "At `i = 0` the outer bracket is hit once more: `jump[0] = 9`, direction flips to `+1`, and `i += d` gives 10 = `len(s)`, so the loop ends.\n\nEach character was appended exactly once and each bracket was jumped over once - O(n) time.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "u", "(", "l", "o", "v", "e", ")", "i", ")"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 9, label: "jump", tone: "amber" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "iloveu",
              sub: "read i at 8, love forwards, u backwards",
            },
          ],
        },
      ],
    },
  ],
};
