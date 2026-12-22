import type { Lesson } from "../../lib/types";

export const evaluateTheBracketPairsOfAString: Lesson = {
  question: 1807,
  statement:
    "You are given a string `s` containing bracket pairs like `(name)` and a 2D string array `knowledge` of `[key, value]` pairs. Replace every bracket pair with the value of its key - or `?` when the key is unknown. Text outside the brackets is copied unchanged.",
  example: {
    input: 's = "(name)is(age)yearsold", knowledge = [["name","bob"],["age","two"]]',
    output: '"bobistwoyearsold"',
    explanation: "`(name)` → bob and `(age)` → two; the pieces `is` and `yearsold` stay as they are.",
  },
  tags: ["Hash Table", "String"],
  approaches: [
    {
      id: "split-rebuild",
      name: "Split + rebuild",
      tagline: "Cut the string at every bracket, translate the pair pieces with the lookup, then glue the pieces back.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "lookup = dict(knowledge)",
        'parts = s.split("(")',
        "result = [parts[0]]",
        "for part in parts[1:]:",
        '    key, rest = part.split(")", 1)',
        '    result.append(lookup.get(key, "?"))',
        "    result.append(rest)",
        'return "".join(result)',
      ],
      code: `def evaluate(s, knowledge):
    lookup = dict(knowledge)
    parts = s.split("(")
    result = [parts[0]]
    for part in parts[1:]:
        key, rest = part.split(")", 1)
        result.append(lookup.get(key, "?"))
        result.append(rest)
    return "".join(result)`,
      steps: [
        {
          title: "Map every key to its value",
          body:
            "Turn `knowledge` into a dictionary so any key can be answered in O(1).\n\n`name → bob`, `age → two`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "name", value: "bob", state: "new" },
                { key: "age", value: "two", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "s", value: '"(name)is(age)yearsold"' }] },
          ],
        },
        {
          title: "Split on (",
          body:
            "`s.split('(')` cuts the string at every opening bracket: `['', 'name)is', 'age)yearsold']`.\n\nThe first piece is the text before the first bracket - here it is empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 0: "active", 8: "active" },
              caption: "split at the two (",
            },
            {
              kind: "vars",
              items: [{ name: "parts", value: '["", "name)is", "age)yearsold"]' }],
            },
          ],
        },
        {
          title: "Seed the result",
          body:
            "`result` starts with `parts[0]`, the leading plain text: `['']`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [{ kind: "vars", items: [{ name: "result", value: '[""]' }] }],
        },
        {
          title: "First part: key = name",
          body:
            "For `part = 'name)is'`, split once on `')'`: everything before is the key `name`, everything after is plain text `is`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["", "name)is", "age)yearsold"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "part", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "key", value: '"name"' },
                { name: "rest", value: '"is"' },
              ],
            },
          ],
        },
        {
          title: "Look up name → bob",
          body:
            "`lookup.get('name', '?')` finds `bob` - the pair is replaced by its value.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "name", value: "bob", state: "found" },
                { key: "age", value: "two", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '["", "bob"]' }] },
          ],
        },
        {
          title: "Append the trailing text",
          body:
            "The text after the bracket - `is` - is not translated, it is appended exactly as it appeared.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "result", value: '["", "bob", "is"]' }] },
          ],
        },
        {
          title: "Next part: age)yearsold",
          body:
            "The loop takes the next piece: key `age`, trailing text `yearsold`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["", "name)is", "age)yearsold"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "part", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "key", value: '"age"' },
                { name: "rest", value: '"yearsold"' },
              ],
            },
          ],
        },
        {
          title: "Look up age → two",
          body:
            "`age` is in the dictionary as `two`. An unknown key would append `?` instead.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "name", value: "bob", state: "muted" },
                { key: "age", value: "two", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "result", value: '["", "bob", "is", "two"]' }],
            },
          ],
        },
        {
          title: "Append yearsold",
          body:
            "The last piece of plain text joins the result: `['', 'bob', 'is', 'two', 'yearsold']`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [{ name: "result", value: '["", "bob", "is", "two", "yearsold"]' }],
            },
          ],
        },
        {
          title: "Join → bobistwoyearsold",
          body:
            "`''.join(result)` glues all the pieces back together - plain text and translated pairs in their original order.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"bobistwoyearsold"',
              sub: "plain text and pair values in their original order",
            },
          ],
        },
      ],
    },
    {
      id: "stack-of-keys",
      name: "Stack + lookup",
      tagline: "Push a fresh buffer on every opening bracket, fill it with letters, pop and translate it on every closing bracket.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "lookup = dict(knowledge)",
        "result, stack = [], []",
        "for c in s:",
        '    if c == "(":',
        "        stack.append([])",
        '    elif c == ")":',
        '        key = "".join(stack.pop())',
        '        result.append(lookup.get(key, "?"))',
        "    elif stack:",
        "        stack[-1].append(c)",
        "    else:",
        "        result.append(c)",
        'return "".join(result)',
      ],
      code: `def evaluate(s, knowledge):
    lookup = dict(knowledge)
    result, stack = [], []
    for c in s:
        if c == "(":
            stack.append([])
        elif c == ")":
            key = "".join(stack.pop())
            result.append(lookup.get(key, "?"))
        elif stack:
            stack[-1].append(c)
        else:
            result.append(c)
    return "".join(result)`,
      steps: [
        {
          title: "Lookup table + empty stack",
          body:
            "Same dictionary as before, plus an empty `stack` and an empty `result`.\n\nThe stack holds one buffer per open bracket - the top buffer collects the current key.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "name", value: "bob", state: "new" },
                { key: "age", value: "two", state: "new" },
              ],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Read ( → push a buffer",
          body:
            "Every `(` starts a new key buffer and pushes it. The stack now holds one empty buffer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 0: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "[]", state: "muted" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Fill the buffer: name",
          body:
            "While a buffer exists, letters are appended to it instead of the result: `n`, `a`, `m`, `e` make the buffer `name`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "name", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Read ) → pop and join",
          body:
            "The closing bracket means the key is complete: pop the buffer and join it into `name`. The stack is empty again.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            { kind: "vars", items: [{ name: "key", value: '"name"' }] },
          ],
        },
        {
          title: "name → bob",
          body:
            "`lookup.get('name', '?')` gives `bob`, appended to the result.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "name", value: "bob", state: "found" },
                { key: "age", value: "two", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '["bob"]' }] },
          ],
        },
        {
          title: "Plain letters go straight to result",
          body:
            "With an empty stack, `i` and `s` are outside any bracket, so they are appended as-is: `['bob', 'i', 's']`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active", 7: "active" },
            },
            { kind: "vars", items: [{ name: "result", value: '["bob", "i", "s"]' }] },
          ],
        },
        {
          title: "Second ( pushes again",
          body:
            "At index 8 another `(` pushes a fresh buffer - the same three-phase story is about to repeat.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 8: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "[]", state: "muted" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop age → two",
          body:
            "`a`, `g`, `e` fill the buffer, then `)` pops it: `age` is looked up as `two` and appended.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "visited" },
              window: { from: 8, to: 12 },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "name", value: "bob", state: "muted" },
                { key: "age", value: "two", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '["bob", "i", "s", "two"]' }] },
          ],
        },
        {
          title: "Copy the tail",
          body:
            "The remaining letters `yearsold` are outside any bracket and land in the result one by one.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 13: "active", 14: "active", 15: "active", 16: "active", 17: "active", 18: "active", 19: "active", 20: "active" },
            },
            {
              kind: "vars",
              items: [{ name: "result", value: '["bob", "i", "s", "two", "yearsold"]' }],
            },
          ],
        },
        {
          title: "Join → final answer",
          body:
            "`''.join(result)` produces `bobistwoyearsold`.\n\nThe stack never held more than one buffer here - with nested brackets it would simply hold several.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"bobistwoyearsold"',
              sub: "one pass over s with a stack of key buffers",
            },
          ],
        },
      ],
    },
    {
      id: "one-pass-buffer",
      name: "One-pass buffer scan",
      tagline: "Walk the string once, toggling an inside flag: letters go to the key buffer or straight to the output.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "lookup = dict(knowledge)",
        "result, key = [], []",
        "inside = False",
        "for c in s:",
        '    if c == "(":',
        "        inside = True",
        '    elif c == ")":',
        "        inside = False",
        '        result.append(lookup.get("".join(key), "?"))',
        "        key = []",
        "    elif inside:",
        "        key.append(c)",
        "    else:",
        "        result.append(c)",
        'return "".join(result)',
      ],
      code: `def evaluate(s, knowledge):
    lookup = dict(knowledge)
    result, key = [], []
    inside = False
    for c in s:
        if c == "(":
            inside = True
        elif c == ")":
            inside = False
            result.append(lookup.get("".join(key), "?"))
            key = []
        elif inside:
            key.append(c)
        else:
            result.append(c)
    return "".join(result)`,
      steps: [
        {
          title: "Build the lookup",
          body:
            "The dictionary is the only preprocessing: `name → bob`, `age → two`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "name", value: "bob", state: "new" },
                { key: "age", value: "two", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "inside", value: "False" }] },
          ],
        },
        {
          title: "Read ( → inside = True",
          body:
            "The flag `inside` marks whether the current character belongs to a bracket pair. On `(` it flips to True - from now on letters are collected, not copied.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "inside", value: "True", state: "active" },
                { name: "key", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Collect name",
          body:
            "Every letter while inside is appended to `key`: `['n', 'a', 'm', 'e']` - shown joined as `name`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 0: "visited", 1: "active", 2: "active", 3: "active", 4: "active" },
              window: { from: 1, to: 4 },
            },
            { kind: "vars", items: [{ name: "key", value: '"name"', state: "active" }] },
          ],
        },
        {
          title: "Read ) → append bob",
          body:
            "`inside` flips back to False, the key is joined and looked up: `bob` is appended (an unknown key would append `?`), then the buffer is cleared.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "name", value: "bob", state: "found" },
                { key: "age", value: "two", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '["bob"]' }] },
          ],
        },
        {
          title: "Plain i, s copied",
          body:
            "Outside the pair (`inside` is False) characters are appended unchanged: `['bob', 'i', 's']`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 6: "active", 7: "active" },
            },
            { kind: "vars", items: [{ name: "result", value: '["bob", "i", "s"]' }] },
          ],
        },
        {
          title: "Second ( → inside again",
          body:
            "Index 8 opens a new pair: `inside = True` once more.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 8: "active" },
            },
            { kind: "vars", items: [{ name: "inside", value: "True", state: "active" }] },
          ],
        },
        {
          title: "age → two appended",
          body:
            "The letters `a`, `g`, `e` fill the buffer, and `)` looks it up: `two` joins the result.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "active" },
              window: { from: 9, to: 11 },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "name", value: "bob", state: "muted" },
                { key: "age", value: "two", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "result", value: '["bob", "i", "s", "two"]' }],
            },
          ],
        },
        {
          title: "Tail yearsold copied",
          body:
            "The rest of the string is plain text, so `inside` stays False and every letter is appended directly.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: [
                "(", "n", "a", "m", "e", ")", "i", "s", "(", "a", "g", "e", ")", "y", "e", "a", "r", "s", "o", "l", "d",
              ],
              states: { 13: "active", 14: "active", 15: "active", 16: "active", 17: "active", 18: "active", 19: "active", 20: "active" },
            },
            {
              kind: "vars",
              items: [{ name: "result", value: '["bob", "i", "s", "two", "yearsold"]' }],
            },
          ],
        },
        {
          title: "Join → bobistwoyearsold",
          body:
            "Join the pieces: `bobistwoyearsold`.\n\nOne pass, one dictionary lookup per pair - O(n + m) time.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"bobistwoyearsold"',
              sub: "a single scan with a flag and a key buffer",
            },
          ],
        },
      ],
    },
  ],
};
