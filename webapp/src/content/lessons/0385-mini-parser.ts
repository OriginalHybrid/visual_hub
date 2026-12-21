import type { Lesson } from "../../lib/types";

export const miniParser: Lesson = {
  question: 385,
  statement:
    "Given a string `s` that encodes a nested list of integers, return the `NestedInteger` it represents. A `NestedInteger` holds either one integer or a list of other `NestedInteger`s (grown with `add`). The encoding is a bare integer like `324`, or a list like `[123,[456,[789]]]` where every element is again an integer or a list.",
  example: {
    input: 's = "[123,[456,[789]]]"',
    output: "[123,[456,[789]]]",
    explanation:
      "The outer list contains the integer 123 and a list; that list contains 456 and another list; the innermost list contains 789.",
  },
  tags: ["String", "Stack", "Depth-First Search"],
  approaches: [
    {
      id: "recursive-descent",
      name: "Recursive descent",
      tagline: "One function parses one value - a number, or a list that recurses for each element.",
      time: "O(n)",
      space: "O(h) call stack",
      pseudocode: [
        "parse(i):",
        "    if s[i] == '[':",
        "        lst = NestedInteger(); i += 1",
        "        while s[i] != ']':",
        "            child, i = parse(i)      # recurse into the element",
        "            lst.add(child)",
        "            if s[i] == ',': i += 1",
        "        return lst, i + 1            # skip the closing ']'",
        "    j = i                           # number: optional '-', then digits",
        "    return NestedInteger(int(s[i:j])), j",
        "return parse(0)[0]                  # drop the final index",
      ],
      code: `def deserialize(s):
    def parse(i):
        if s[i] == '[':
            lst = NestedInteger()
            i += 1
            while s[i] != ']':
                child, i = parse(i)
                lst.add(child)
                if s[i] == ',':
                    i += 1
            return lst, i + 1
        j = i
        if s[j] == '-':
            j += 1
        while j < len(s) and s[j].isdigit():
            j += 1
        return NestedInteger(int(s[i:j])), j
    return parse(0)[0]`,
      steps: [
        {
          title: "parse(0): the value starts with [",
          body:
            "`parse(i)` reads exactly one value starting at index `i` and returns it together with the index just past it. The first question is always: is `s[i]` a `[`?\n\nHere `s[0] = '['`, so the value is a list. Create an empty `NestedInteger`, step past the bracket (`i = 1`) and read elements until the matching `]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "parse(0)", args: "i = 0 · sees '['", state: "active" }],
            },
          ],
        },
        {
          title: "parse(1): scan digits → 123",
          body:
            "`s[1] = '1'` is not `[`, so this call parses a number: `j` walks over the digits 1, 2, 3 and stops at index 4, where `s[4] = ','` is not a digit.\n\nThe slice is `s[1:4] = '123'` - and only now do we convert it: `int('123') = 123`. The call returns `(123, 4)`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [{ name: "j", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i:j]", value: "'123'" },
                { name: "int(...)", value: "123", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(1)", args: "number", state: "returning" },
                { name: "parse(0)", args: "list · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Add 123 to the outer list",
          body:
            "Back in the list loop: `lst.add(123)` makes the outer list `[123]`. The next character is a comma, so `i` advances to 5 and the loop asks for the next element.\n\nNothing is closed yet - the list keeps collecting.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 1: "found", 2: "found", 3: "found", 4: "visited" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              items: [{ name: "outer list", value: "[123]", state: "new" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "parse(0)", args: "lst = [123]", state: "active" }],
            },
          ],
        },
        {
          title: "parse(5): a nested list begins",
          body:
            "The loop calls `parse(5)`. This time `s[5] = '['` again, so a second, inner list is created and `i` becomes 6.\n\nThe recursion is now two levels deep: the inner call returns only when its own `]` is found.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(5)", args: "i = 5 · sees '['", state: "active" },
                { name: "parse(0)", args: "list · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "parse(6): scan 456",
          body:
            "Digits at 6, 7, 8; `j` stops at 9 where `s[9] = ','`. The slice `s[6:9] = '456'` converts to `456`.\n\nThis value belongs to the inner list, not the outer one - every frame adds to its own `lst`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 6: "visited", 7: "visited", 8: "visited", 9: "compare" },
              pointers: [{ name: "j", index: 9 }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i:j]", value: "'456'" },
                { name: "int(...)", value: "456", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(6)", args: "number", state: "returning" },
                { name: "parse(5)", args: "list · waiting", state: "waiting" },
                { name: "parse(0)", args: "list · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Add 456, then open a third list",
          body:
            "`inner.add(456)` gives `[456]`; the comma at 9 is skipped and `i = 10`. Since `s[10] = '['` is not `]`, the inner loop recurses once more - `parse(10)` creates list C.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 6: "found", 7: "found", 8: "found", 9: "visited", 10: "active" },
              pointers: [{ name: "i", index: 10 }],
            },
            {
              kind: "vars",
              items: [{ name: "inner list", value: "[456]" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(10)", args: "i = 10 · sees '['", state: "active" },
                { name: "parse(5)", args: "list · waiting", state: "waiting" },
                { name: "parse(0)", args: "list · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "parse(11): scan 789",
          body:
            "Digits at 11, 12, 13; `j` stops at 14 where `s[14] = ']'`. `int('789') = 789`.\n\nThis is the deepest number - three lists are open at once.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 11: "visited", 12: "visited", 13: "visited", 14: "compare" },
              pointers: [{ name: "j", index: 14 }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i:j]", value: "'789'" },
                { name: "int(...)", value: "789", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(11)", args: "number", state: "returning" },
                { name: "parse(10)", args: "list · waiting", state: "waiting" },
                { name: "parse(5)", args: "list · waiting", state: "waiting" },
                { name: "parse(0)", args: "list · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "']' at 14: close the innermost list",
          body:
            "`parse(11)` returned `(789, 14)`, so C becomes `[789]`. Then the while condition checks `s[14]`: it is `]`, so C's loop ends and C returns `([789], 15)`.\n\nNote that `[789]` is a **list**, not the integer 789 - that is exactly what nesting means.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 14: "active" },
              pointers: [{ name: "i", index: 14 }],
            },
            {
              kind: "vars",
              items: [{ name: "list C", value: "[789]", state: "found" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(10)", args: "C = [789] · returning", state: "returning" },
                { name: "parse(5)", args: "list · waiting", state: "waiting" },
                { name: "parse(0)", args: "list · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in B: add [789]",
          body:
            "The returned list is added as a single element: `B.add([789])` → `B = [456, [789]]`. The next character is `]` at 15, so B's loop ends too and B returns `([456, [789]], 16)`.\n\nOne element of B is an integer, the other is a whole list.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 14: "visited", 15: "active" },
              pointers: [{ name: "i", index: 15 }],
            },
            {
              kind: "vars",
              items: [{ name: "list B", value: "[456, [789]]", state: "found" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse(5)", args: "B = [456, [789]] · returning", state: "returning" },
                { name: "parse(0)", args: "list · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in A: add B",
          body:
            "`A.add(B)` → `A = [123, [456, [789]]]`. And `s[16] = ']'` closes the outer list as well: A returns `(A, 17)`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 15: "visited", 16: "active" },
              pointers: [{ name: "i", index: 16 }],
            },
            {
              kind: "vars",
              items: [{ name: "list A", value: "[123, [456, [789]]]", state: "found" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "parse(0)", args: "A · returning", state: "returning" }],
            },
          ],
        },
        {
          title: "Return the outer list",
          body:
            "The wrapper `return parse(0)[0]` drops the final index and returns the list. Every character is read once, so the walk is O(n) - the call stack is only as deep as the nesting.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: {
                0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found",
                7: "found", 8: "found", 9: "found", 10: "found", 11: "found", 12: "found", 13: "found",
                14: "found", 15: "found", 16: "found",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: "[123,[456,[789]]]",
              sub: "a list nested three levels deep",
            },
          ],
        },
      ],
    },
    {
      id: "stack-parse",
      name: "Stack parse",
      tagline: "One pass over the characters: '[' opens a list, a number fills it, ']' closes it into its parent.",
      time: "O(n)",
      space: "O(depth)",
      pseudocode: [
        "if s[0] != '[': return int(s)          # a bare number",
        "stack, i = [], 0                      # i = start of the current token",
        "for j, ch in enumerate(s):",
        "    if ch == '[':",
        "        push a new empty list; i = j + 1",
        "    elif ch in ',]':",
        "        token = s[i:j]                 # digits (maybe '-') since the last delimiter",
        "        if token: push int(token) into stack[-1]",
        "        if ch == ']' and stack has a parent:",
        "            pop the finished list into its parent",
        "        i = j + 1",
        "return stack[-1]",
      ],
      code: `def deserialize(s):
    if s[0] != '[':
        return NestedInteger(int(s))
    stack = []
    i = 0
    for j, ch in enumerate(s):
        if ch == '[':
            stack.append(NestedInteger())
            i = j + 1
        elif ch in ',]':
            token = s[i:j]
            if token:
                stack[-1].add(NestedInteger(int(token)))
            if ch == ']' and len(stack) > 1:
                done = stack.pop()
                stack[-1].add(done)
            i = j + 1
    return stack[-1]`,
      steps: [
        {
          title: "j = 0: '[' pushes a list",
          body:
            "The stack holds the lists that are still **open**. When a `[` arrives, push a fresh empty list and remember that the next token starts at `i = j + 1`.\n\nNo recursion needed - the stack itself remembers the nesting.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "stack",
              label: "stack · open lists",
              items: [{ value: "[ ]", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "j = 4: the token is '123'",
          body:
            "A `,` or `]` ends whatever token started at `i`. Before doing anything with it, take the slice: `s[1:4] = '123'`.\n\nIt is non-empty, so it will be converted to `int('123') = 123` and added to the top list in the next step.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack · open lists",
              items: [{ value: "[ ]" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "token", value: "'123'" },
                { name: "int(token)", value: "123", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Push 123 into the top list",
          body:
            "`stack[-1].add(123)` - the top list becomes `[123]`. Then `i = j + 1 = 5` marks the start of the next token.\n\nThe list is still open: the stack entry is the same list, it just gained one element.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 4: "visited" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack · open lists",
              items: [{ value: "[123]", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "i", value: "5" }] },
          ],
        },
        {
          title: "j = 5: '[' pushes a second list",
          body:
            "Another `[` - push a new empty list on top of the first. The stack is `[[123], [ ]]` reading bottom to top.\n\nThe new list is where 456 will go; the outer list waits underneath.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 5: "active" },
              pointers: [{ name: "j", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack · open lists",
              items: [{ value: "[123]" }, { value: "[ ]", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "i", value: "6" }] },
          ],
        },
        {
          title: "j = 9: token '456'",
          body:
            "At the comma, slice from `i = 6`: `s[6:9] = '456'`. Convert: `int('456') = 456`.\n\nThe stack is untouched until the token is known.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "j", index: 9 }],
            },
            {
              kind: "stack",
              label: "stack · open lists",
              items: [{ value: "[123]" }, { value: "[ ]" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "6" },
                { name: "token", value: "'456'" },
                { name: "int(token)", value: "456", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Push 456 into the inner list",
          body:
            "The top list becomes `[456]` and `i` moves to 10. The outer `[123]` is unchanged below it - each stack level collects only its own elements.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 9: "visited" },
              pointers: [{ name: "i", index: 10 }],
            },
            {
              kind: "stack",
              label: "stack · open lists",
              items: [{ value: "[123]" }, { value: "[456]", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "j = 10: '[' pushes a third list",
          body:
            "One more `[` - the stack is three deep: `[[123], [456], [ ]]`. Each level will receive the numbers or lists that belong to it.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 10: "active" },
              pointers: [{ name: "j", index: 10 }],
            },
            {
              kind: "stack",
              label: "stack · open lists",
              items: [{ value: "[123]" }, { value: "[456]" }, { value: "[ ]", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "i", value: "11" }] },
          ],
        },
        {
          title: "j = 14: token '789'",
          body:
            "At the first `]`, slice `s[11:14] = '789'` → `789`. This time the delimiter is a `]`, so after adding the number the list is also closed.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 10: "visited", 11: "visited", 12: "visited", 13: "visited", 14: "active" },
              pointers: [{ name: "j", index: 14 }],
            },
            {
              kind: "stack",
              label: "stack · open lists",
              items: [{ value: "[123]" }, { value: "[456]" }, { value: "[ ]" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "11" },
                { name: "token", value: "'789'" },
                { name: "int(token)", value: "789", state: "new" },
              ],
            },
          ],
        },
        {
          title: "']' at 14: add 789, pop into 456",
          body:
            "First `stack[-1].add(789)` → the third list is `[789]`. Then, because the stack has a parent, pop it and add the whole list to the new top: `[456]` becomes `[456, [789]]`.\n\nThat pop is the nesting step - the finished list is attached as **one** element of its parent.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 14: "visited" },
              pointers: [{ name: "i", index: 15 }],
            },
            {
              kind: "stack",
              label: "stack · open lists",
              items: [{ value: "[123]" }, { value: "[456, [789]]", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "i", value: "15" }] },
          ],
        },
        {
          title: "']' at 15: pop into the outer list",
          body:
            "`s[15] = ']'` - the token is empty (the previous character is `]`), so nothing is added. The top list `[456, [789]]` is finished: pop it into the outer list → `[123, [456, [789]]]`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: { 15: "visited" },
              pointers: [{ name: "i", index: 16 }],
            },
            {
              kind: "stack",
              label: "stack · open lists",
              items: [{ value: "[123, [456, [789]]]", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "i", value: "16" }] },
          ],
        },
        {
          title: "']' at 16: nothing left to pop → return",
          body:
            "The last `]` finds only one list on the stack, so there is no parent to pop into. The loop ends and `stack[-1]` is returned - the fully nested list.\n\nEach character is pushed, scanned or popped once: O(n) time, O(depth) extra stack.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "1", "2", "3", ",", "[", "4", "5", "6", ",", "[", "7", "8", "9", "]", "]", "]"],
              states: {
                0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found",
                7: "found", 8: "found", 9: "found", 10: "found", 11: "found", 12: "found", 13: "found",
                14: "found", 15: "found", 16: "found",
              },
            },
            {
              kind: "stack",
              label: "stack · open lists",
              items: [{ value: "[123, [456, [789]]]", state: "found" }],
              topLabel: "top",
            },
            {
              kind: "answer",
              label: "return",
              value: "[123,[456,[789]]]",
              sub: "O(n) time · O(depth) space",
            },
          ],
        },
      ],
    },
  ],
};
