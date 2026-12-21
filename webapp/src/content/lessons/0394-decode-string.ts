import type { Lesson } from "../../lib/types";

export const decodeString: Lesson = {
  question: 394,
  statement:
    "Given an encoded string `s`, return its decoded string. The rule is `k[encoded_string]`: the bracketed part is repeated exactly `k` times, where `k` is a positive integer. The input is always valid, digits only appear as repeat counts, and blocks can be nested.",
  example: {
    input: 's = "3[a]2[bc]"',
    output: '"aaabcbc"',
    explanation: '"3[a]" expands to "aaa" and "2[bc]" to "bcbc", so the whole string is "aaa" + "bcbc".',
  },
  tags: ["String", "Stack", "Recursion"],
  approaches: [
    {
      id: "recursion",
      name: "Recursion",
      tagline: "A block inside brackets is the same problem again: decode it, then repeat it count times.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def helper(i):                     # decode s starting at i",
        "    result, count = [], 0",
        '    while i < n and s[i] != "]":',
        "        if s[i] is a digit: count = count*10 + digit; i += 1",
        '        elif s[i] == "[":',
        "            inner, i = helper(i + 1)",
        "            result.append(inner * count)",
        "            count = 0",
        "        else: result.append(s[i]); i += 1",
        '    return "".join(result), i + 1    # i + 1 skips "]"',
        "return helper(0)[0]",
      ],
      code: `def decode_string(s):
    def helper(i):
        result, count = [], 0
        while i < len(s) and s[i] != "]":
            c = s[i]
            if c.isdigit():
                count = count * 10 + int(c)
                i += 1
            elif c == "[":
                inner, i = helper(i + 1)
                result.append(inner * count)
                count = 0
            else:
                result.append(c)
                i += 1
        return "".join(result), i + 1
    return helper(0)[0]`,
      steps: [
        {
          title: "helper(0) starts",
          body:
            "Recursion mirrors the grammar: a block is a sequence of letters and `count[block]` pieces. `helper(i)` decodes from index `i` until it meets the `]` that closes the current block.\n\nStart at `i = 0` with an empty result and `count = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: '""' },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "'3' is a digit → count = 3",
          body:
            "Digits build the repeat count one at a time: `count = 0 * 10 + 3 = 3`, then `i` moves past the digit.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0 * 10", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "'[' → decode the inside first",
          body:
            "At `[` the pending count and the text so far must wait. Call `helper(i + 1)` = `helper(2)` - the first character inside the block.\n\nThis is the key move: the bracketed text is a smaller instance of the same problem.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "i = 2", state: "active" },
                { name: "helper", args: "i = 0 · count = 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside: collect 'a'",
          body:
            "The inner call sees `'a'`: not a digit, not a bracket, so append it to the inner result and advance `i` to 3.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "i = 2", state: "active" },
                { name: "helper", args: "i = 0 · count = 3", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "inner result", value: '"a"' }] },
          ],
        },
        {
          title: "']' → return the inner block",
          body:
            '`s[3]` is `]`, so the while loop stops. The inner call returns the joined text `"a"` together with `i + 1 = 4` - the index just past the bracket.',
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: 'i = 2 → return ("a", 4)', state: "returning" },
                { name: "helper", args: "i = 0 · count = 3", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: 'Back outside: "a" × 3',
          body:
            'Control returns with `inner = "a"` and `i = 4`. The pending count was 3, so append `"a" * 3 = "aaa"` and reset `count` to 0.\n\nResult so far: `"aaa"`.',
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "helper", args: "i = 0", state: "active" }],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "inner * count", value: '"a" × 3 = "aaa"' },
                { name: "result", value: '"aaa"', state: "new" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "'2' → count = 2",
          body: "Next digit: `count = 0 * 10 + 2 = 2`, and `i` moves to 5.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 4: "visited" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "0 * 10", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "'[' → recurse at 6",
          body: "Another `[`, another nested call: `helper(6)` decodes `bc` and stops at the `]` at index 8.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "i = 6", state: "active" },
                { name: "helper", args: "i = 0 · count = 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'Inside: "bc" then return',
          body:
            '`\'b\'` and `\'c\'` are appended, `i` reaches 8, and `]` ends the loop. The call returns `("bc", 9)`.',
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: 'i = 6 → return ("bc", 9)', state: "returning" },
                { name: "helper", args: "i = 0 · count = 2", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 6: "visited", 7: "visited", 8: "active" },
              pointers: [{ name: "i", index: 8 }],
            },
            { kind: "vars", items: [{ name: "inner", value: '"bc"' }] },
          ],
        },
        {
          title: 'Append "bcbc" → "aaabcbc"',
          body:
            '`inner * count` = `"bc" * 2 = "bcbc"`, appended to `"aaa"` → `"aaabcbc"`. `count` resets to 0 and `i` is 9.',
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "inner * count", value: '"bc" × 2 = "bcbc"' },
                { name: "result", value: '"aaabcbc"', state: "found" },
              ],
            },
          ],
        },
        {
          title: 'i == n → return "aaabcbc"',
          body:
            '`i = 9 = len(s)`, so the outer loop ends too. `helper(0)` returns `("aaabcbc", 10)` and the code keeps `[0]`.\n\nThe recursion handled the nesting for free - each `[` was one call.',
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: '"aaabcbc"', sub: "the fully decoded string" },
          ],
        },
      ],
    },
    {
      id: "two-stacks",
      name: "Two stacks",
      tagline: "A stack of pending counts and a stack of paused strings - push on [, pop on ].",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts, pieces = [], []",
        'current, count = "", 0',
        "for c in s:",
        "    if digit: count = count * 10 + int(c)",
        '    elif c == "[": push count, push current, reset both',
        '    elif c == "]": current = pieces.pop() + current * counts.pop()',
        "    else: current += c",
        "return current",
      ],
      code: `def decode_string(s):
    counts, pieces = [], []
    current, count = "", 0
    for c in s:
        if c.isdigit():
            count = count * 10 + int(c)
        elif c == "[":
            counts.append(count)
            pieces.append(current)
            current, count = "", 0
        elif c == "]":
            current = pieces.pop() + current * counts.pop()
        else:
            current += c
    return current`,
      steps: [
        {
          title: "Two stacks, one builder",
          body:
            "The reference solution uses two parallel stacks: `counts` remembers each pending repeat factor and `pieces` remembers the text built before each `[`.\n\n`current` is the text being built right now.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "counts", items: [] },
            { kind: "stack", label: "pieces", items: [] },
            { kind: "vars", items: [{ name: "current", value: '""' }] },
          ],
        },
        {
          title: "'3' → count = 3",
          body: "A digit only updates the pending count: `0 * 10 + 3 = 3`. Nothing is pushed yet.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0 * 10", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "'[' → push 3 and start fresh",
          body:
            'On `[`, save the pending factor on `counts` and the text so far on `pieces`, then start a fresh block: `current = ""`, `count = 0`.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "counts", items: [{ value: "3", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "pieces", items: [{ value: '""', state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "current", value: '""' },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "'a' → current = \"a\"",
          body: "A letter is appended to the current block, and the loop moves on.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "stack", label: "counts", items: [{ value: "3" }], topLabel: "top" },
            { kind: "stack", label: "pieces", items: [{ value: '""' }], topLabel: "top" },
            { kind: "vars", items: [{ name: "current", value: '"a"' }] },
          ],
        },
        {
          title: "']' → expand: \"a\" × 3",
          body:
            'Pop the saved pair and close the block. Compute `"a" * 3 = "aaa"` first, then prepend the outer piece: `current = "" + "aaa" = "aaa"`.',
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", left: '"a"', op: "×", right: "3", result: '"aaa"' },
            { kind: "stack", label: "counts", items: [], topLabel: "empty" },
            { kind: "stack", label: "pieces", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "current", value: '"aaa"', state: "new" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "'2' → count = 2",
          body: "Same pattern again: the digit 2 is accumulated into `count`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 4: "visited" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "0 * 10", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "'[' → push 2 and \"aaa\"",
          body:
            'The stacks now hold the context for the next block: `counts = [2]`, `pieces = ["aaa"]`, and `current` restarts empty.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "stack", label: "counts", items: [{ value: "2", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "pieces", items: [{ value: '"aaa"', state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "current", value: '""' },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "'bc' → current = \"bc\"",
          body: "Both letters are appended, so the block being built is `\"bc\"`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "]", "2", "[", "b", "c", "]"],
              states: { 6: "visited", 7: "active" },
              window: { from: 6, to: 7 },
              pointers: [{ name: "i", index: 8 }],
            },
            { kind: "stack", label: "counts", items: [{ value: "2" }], topLabel: "top" },
            { kind: "stack", label: "pieces", items: [{ value: '"aaa"' }], topLabel: "top" },
            { kind: "vars", items: [{ name: "current", value: '"bc"' }] },
          ],
        },
        {
          title: "']' → \"aaa\" + \"bc\" × 2",
          body:
            'Pop again: the factor is 2 and the outer text is `"aaa"`. Compute `"bc" * 2 = "bcbc"`, then `"aaa" + "bcbc" = "aaabcbc"`.',
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", left: '"bc"', op: "×", right: "2", result: '"bcbc"' },
            { kind: "stack", label: "counts", items: [], topLabel: "empty" },
            { kind: "stack", label: "pieces", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "pieces.pop()", value: '"aaa"' },
                { name: "current", value: '"aaabcbc"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return current",
          body:
            "The loop ends and `current` is the fully decoded string.\n\nEvery character is pushed or appended once - O(n) time, O(n) extra space.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: '"aaabcbc"' }],
        },
      ],
    },
    {
      id: "stack-of-pairs",
      name: "Stack of (count, string) pairs",
      tagline: "Zip the two stacks into one: each [ pushes (count, text), each ] pops and expands it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        'current, count = "", 0',
        "for c in s:",
        "    if digit: count = count * 10 + int(c)",
        '    elif c == "[": stack.append((count, current)); current, count = "", 0',
        '    elif c == "]": k, outer = stack.pop(); current = outer + current * k',
        "    else: current += c",
        "return current",
      ],
      code: `def decode_string(s):
    stack = []
    current, count = "", 0
    for c in s:
        if c.isdigit():
            count = count * 10 + int(c)
        elif c == "[":
            stack.append((count, current))
            current, count = "", 0
        elif c == "]":
            k, outer = stack.pop()
            current = outer + current * k
        else:
            current += c
    return current`,
      steps: [
        {
          title: "One stack of (count, text) pairs",
          body:
            'The two stacks can be zipped into one: each `[` pushes a single tuple `(count, current)`, and each `]` pops it.\n\nWe trace `s = "3[a2[c]]"`, which needs two nested blocks.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "2", "[", "c", "]", "]"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "vars",
              items: [
                { name: "current", value: '""' },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "'3' → count = 3",
          body: "Accumulate the digit: `count = 0 * 10 + 3 = 3`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "2", "[", "c", "]", "]"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0 * 10", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "'[' → push (3, \"\")",
          body:
            'Push the pair and reset: the stack remembers `3` and the empty text before the block.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "2", "[", "c", "]", "]"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: '(3, "")', state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "current", value: '""' },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "'a' → current = \"a\"",
          body: "Letters always go to `current`, the text of the block being built.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "2", "[", "c", "]", "]"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: '(3, "")' }], topLabel: "top" },
            { kind: "vars", items: [{ name: "current", value: '"a"' }] },
          ],
        },
        {
          title: "'2' → count = 2",
          body: "Another digit: `count = 0 * 10 + 2 = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "2", "[", "c", "]", "]"],
              states: { 3: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "0 * 10", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2", state: "new" },
                { name: "current", value: '"a"' },
              ],
            },
          ],
        },
        {
          title: "'[' → push (2, \"a\")",
          body:
            'The new pair sits on top: `(2, "a")` - repeat factor 2, outer text `"a"`. Below it, `(3, "")` waits.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "2", "[", "c", "]", "]"],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: '(2, "a")', state: "active" },
                { value: '(3, "")' },
              ],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "current", value: '""' },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "'c' → current = \"c\"",
          body: "The innermost block contains just `c`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "[", "a", "2", "[", "c", "]", "]"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: '(2, "a")' },
                { value: '(3, "")' },
              ],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "current", value: '"c"' }] },
          ],
        },
        {
          title: "']' → pop (2, \"a\") and expand",
          body:
            'Pop the top pair: `k = 2`, `outer = "a"`. Compute `"c" * 2 = "cc"`, then `"a" + "cc" = "acc"` and store it back in `current`.\n\nThe innermost block is gone - only `(3, "")` remains.',
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", left: '"c"', op: "×", right: "2", result: '"cc"' },
            { kind: "stack", label: "stack", items: [{ value: '(3, "")' }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "outer", value: '"a"' },
                { name: "current", value: '"acc"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "']' → pop (3, \"\") and expand",
          body:
            'Pop the last pair: `k = 3`, `outer = ""`. Compute `"acc" * 3 = "accaccacc"`, then `"" + "accaccacc"` is just `"accaccacc"`.\n\nThe stack is empty and `current` holds the whole decoded string.',
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", left: '"acc"', op: "×", right: "3", result: '"accaccacc"' },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "outer", value: '""' },
                { name: "current", value: '"accaccacc"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return current",
          body:
            'The loop is over, so return `current`: `"accaccacc"`.\n\nOne stack of pairs, one pass, O(n) time and O(n) space.',
          pseudoLine: 8,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: '"accaccacc"' }],
        },
      ],
    },
  ],
};
