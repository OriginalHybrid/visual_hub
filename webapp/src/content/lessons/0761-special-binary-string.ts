import type { Lesson } from "../../lib/types";

export const specialBinaryString: Lesson = {
  question: 761,
  statement:
    "A special binary string has the same number of `1`s and `0`s, and every prefix has at least as many `1`s as `0`s. Given a special string `s`, you may repeatedly choose two consecutive non-empty special substrings and swap them. Return the lexicographically largest special string you can obtain.",
  example: {
    input: 's = "11011000"',
    output: '"11100100"',
    explanation:
      "The inside '101100' reorders to '110010', and the outer shell turns that into '1' + '110010' + '0' = '11100100'.",
  },
  tags: ["String", "Recursion", "Sorting"],
  approaches: [
    {
      id: "bubble-swap",
      name: "Swap neighbours (bubble)",
      tagline: "Simulate the only move the problem allows: swap adjacent blocks while the left one is smaller.",
      time: "O(n³) worst case",
      space: "O(n)",
      pseudocode: [
        "parts, bal, start = [], 0, 0",
        "for i, ch in enumerate(s):",
        "    bal += +1 for '1', -1 for '0'",
        "    if bal == 0:                  # a primitive block ends",
        "        parts.append(solve(s[start+1:i]))",
        "        start = i + 1",
        "parts = ['1' + p + '0' for p in parts]",
        "repeat until no swap:",
        "    for each adjacent pair (a, b):",
        "        if a < b: swap(a, b)       # the allowed move",
        "return ''.join(parts)",
      ],
      code: `def make_largest_special(s):
    parts, bal, start = [], 0, 0
    for i, ch in enumerate(s):
        bal += 1 if ch == "1" else -1
        if bal == 0:
            parts.append(make_largest_special(s[start + 1:i]))
            start = i + 1
    parts = ["1" + p + "0" for p in parts]
    swapped = True
    while swapped:
        swapped = False
        for i in range(len(parts) - 1):
            if parts[i] < parts[i + 1]:
                parts[i], parts[i + 1] = parts[i + 1], parts[i]
                swapped = True
    return "".join(parts)`,
      steps: [
        {
          title: "Scan the balance",
          body:
            "Treat `1` as +1 and `0` as -1, then add them up left to right. A special string never goes negative, and the balance returns to 0 exactly where one primitive block ends.\n\nFor `11011000` the running balance is 1, 2, 1, 2, 3, 2, 1, 0 - it touches 0 only at the very last index.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Blocks are balanced",
            text: "Every primitive block has equal numbers of 1s and 0s, so the balance is back at 0 on its last character.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1", "1", "0", "0", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "active" },
              pointers: [{ name: "i", index: 7, tone: "mint" }],
              caption: "balance after each character: 1 2 1 2 3 2 1 0",
            },
            {
              kind: "matrix",
              label: "balance trace",
              rows: [
                ["i", 0, 1, 2, 3, 4, 5, 6, 7],
                ["ch", "1", "1", "0", "1", "1", "0", "0", "0"],
                ["bal", 1, 2, 1, 2, 3, 2, 1, 0],
              ],
              states: { "2,7": "found" },
              caption: "only the last column reaches 0",
            },
          ],
        },
        {
          title: "One block → recurse inside",
          body:
            "Balance 0 at index 7 means the whole string is a single primitive block. The outer `1` and `0` are just a shell; the inside `s[1:7] = 101100` is what actually gets rearranged.\n\nSo call the function on `101100`, and the shell is put back once it returns.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1", "1", "0", "0", "0"],
              states: { 0: "out", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active", 7: "out" },
              window: { from: 1, to: 6 },
              pointers: [
                { name: "start", index: 0, tone: "muted" },
                { name: "i", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('101100')", args: "the inside", state: "active" },
                { name: "solve('11011000')", args: "waiting for the inside", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside 101100: two blocks",
          body:
            "Scan `101100` the same way: 1, 0, then 1, 2, 1, 0. The balance hits 0 twice, at indices 1 and 5, so this level is two blocks back to back: `10` and `1100`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "inside = 101100",
              chars: true,
              values: ["1", "0", "1", "1", "0", "0"],
              states: { 1: "compare", 5: "compare" },
              caption: "balance returns to 0 at indices 1 and 5",
            },
            {
              kind: "matrix",
              label: "balance trace",
              rows: [
                ["i", 0, 1, 2, 3, 4, 5],
                ["ch", "1", "0", "1", "1", "0", "0"],
                ["bal", 1, 0, 1, 2, 1, 0],
              ],
              states: { "2,1": "found", "2,5": "found" },
            },
          ],
        },
        {
          title: "Recurse into each block",
          body:
            "A zero crossing closes a block, so the code calls itself on each inside: `solve('')` for `10` and `solve('10')` for `1100`.\n\nEach call is independent - it only sees its own slice, never the whole string.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "inside = 101100",
              chars: true,
              values: ["1", "0", "1", "1", "0", "0"],
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare", 4: "compare", 5: "compare" },
              connectors: [
                { from: 0, to: 1, label: "block 1", tone: "amber" },
                { from: 2, to: 5, label: "block 2", tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "insides",
              entries: [
                { key: "10", value: "inside ''", state: "active" },
                { key: "1100", value: "inside '10'", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('10')", args: "inside of 1100", state: "active" },
                { name: "solve('101100')", args: "second block · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Wrap: 1 + inside + 0",
          body:
            "Each block is rebuilt around its solved inside: `1 + '' + 0 = 10` and `1 + 10 + 0 = 1100`.\n\nNow the list holds two finished special blocks - and the only move left is to swap them.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["10", "1100"],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "hash",
              label: "solved blocks",
              entries: [
                { key: "10", value: "10", state: "new" },
                { key: "1100", value: "1100", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "wrap(10)", value: "'1' + '' + '0' = '10'" },
                { name: "wrap(1100)", value: "'1' + '10' + '0' = '1100'" },
              ],
            },
          ],
        },
        {
          title: "Compare 10 vs 1100",
          body:
            "Lexicographic order is decided by the first differing character. Both blocks start with `1`; at index 1 the first has `0` and the second has `1`.\n\nSince `0 < 1`, `10 < 1100`: the pair is out of order and the larger block should come first.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["10", "1100"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "compare", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "10",
              op: "<",
              right: "1100",
              result: "True",
              verdict: "too-small",
              verdictText: "left < right → swap them",
            },
          ],
        },
        {
          title: "Swap the neighbours",
          body:
            "Swap them - this is exactly the move the problem allows, applied to two consecutive special blocks. The list becomes `['1100', '10']`.\n\nA second pass compares `1100` with `10` and finds no inversion, so the bubble loop stops.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["1100", "10"],
              states: { 0: "found", 1: "visited" },
              connectors: [{ from: 0, to: 1, label: "swapped", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "swapped", value: "True → False" },
                { name: "pass", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Shell back on",
          body:
            "Joining the sorted blocks gives the solved inside `110010`. The outer call now wraps it in its shell: `1 + 110010 + 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "1 + 110010",
              op: "+",
              right: "0",
              result: "11100100",
              verdict: "match",
              verdictText: "the shell goes back around the solved inside",
            },
          ],
        },
        {
          title: "Return 11100100",
          body:
            "Every block at every level is now in descending order, so no allowed swap can improve the string. This is the lexicographically largest arrangement.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["1", "1", "1", "0", "0", "1", "0", "0"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "11100100", sub: "the largest reachable special string" },
          ],
        },
      ],
    },
    {
      id: "stack-parse",
      name: "Stack parse + sort",
      tagline: "One pass with a stack of child lists: open a list on every 1, sort and wrap on every 0.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "stack = [[]]                    # one list per open block",
        "for ch in s:",
        "    if ch == '1': push new []   # open a block",
        "    else:                       # close the block",
        "        children = pop()",
        "        sort children largest first",
        "        block = '1' + join(children) + '0'",
        "        push block onto the parent list",
        "root = pop(); sort root largest first",
        "return join(root)",
      ],
      code: `def make_largest_special(s):
    stack = [[]]
    for ch in s:
        if ch == "1":
            stack.append([])
        else:
            children = stack.pop()
            children.sort(reverse=True)
            block = "1" + "".join(children) + "0"
            stack[-1].append(block)
    root = stack.pop()
    root.sort(reverse=True)
    return "".join(root)`,
      steps: [
        {
          title: "One list per open block",
          body:
            "Instead of recursing, keep a stack of lists. Each `1` opens a block (push an empty list); each `0` closes it (pop, sort its children, wrap them, and hand the block to the parent).\n\nAt the start only the root list exists, sitting at the bottom of the stack.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "[]", state: "active" }],
              topLabel: "root",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1", "1", "0", "0", "0"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
          ],
        },
        {
          title: "Two 1s → push twice",
          body:
            "Characters 0 and 1 are both `1`, so two blocks open: the outer block and one nested inside it. Each push is a fresh empty child list.\n\nThe root list stays at the bottom, waiting for finished blocks.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "[]", state: "muted" },
                { value: "[]", state: "muted" },
                { value: "[]", state: "active" },
              ],
              topLabel: "innermost",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1", "1", "0", "0", "0"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
          ],
        },
        {
          title: "Close: 1 + '' + 0 = 10",
          body:
            "Index 2 is `0`, so the innermost block closes. Pop its empty child list, sort it (nothing to do), wrap it as `1 + '' + 0 = 10`, and append the block to the parent list.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1", "1", "0", "0", "0"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "calc",
              left: "1 + ''",
              op: "+",
              right: "0",
              result: "10",
              verdict: "match",
              verdictText: "the first block is 10",
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "[]", state: "muted" },
                { value: "['10']", state: "found" },
              ],
              topLabel: "parent",
            },
          ],
        },
        {
          title: "Next two 1s → push again",
          body:
            "Indices 3 and 4 are `11`: open a block, then another one inside it. The stack grows back to four lists.\n\nNothing is sorted yet - blocks only get their shape when they close.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "[]", state: "muted" },
                { value: "['10']", state: "muted" },
                { value: "[]", state: "muted" },
                { value: "[]", state: "active" },
              ],
              topLabel: "innermost",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1", "1", "0", "0", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "ch", index: 4 }],
            },
          ],
        },
        {
          title: "Index 5 closes another 10",
          body:
            "The `0` at index 5 pops the empty list again: `1 + '' + 0 = 10`, appended to its parent. The stack is now three lists deep.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "[]", state: "muted" },
                { value: "['10']", state: "muted" },
                { value: "['10']", state: "found" },
              ],
              topLabel: "open block",
            },
            {
              kind: "vars",
              items: [
                { name: "children", value: "[]", state: "muted" },
                { name: "block", value: "10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Index 6 closes the middle block",
          body:
            "Now the popped list is `['10']`. Sorting it changes nothing, so the block is `1 + 10 + 0 = 1100`, appended to the outer block's list.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "1 + 10",
              op: "+",
              right: "0",
              result: "1100",
              verdict: "match",
              verdictText: "the middle block is 1100",
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "[]", state: "muted" },
                { value: "['10', '1100']", state: "active" },
              ],
              topLabel: "outer block",
            },
          ],
        },
        {
          title: "Index 7: sort the children",
          body:
            "The last `0` pops `['10', '1100']`. Before wrapping, the children are sorted largest first - compare them: `10` vs `1100`, and `0 < 1` at index 1, so `1100` wins.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "children before sort",
              values: ["10", "1100"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "10 < 1100", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "10",
              op: "<",
              right: "1100",
              result: "True",
              verdict: "too-small",
              verdictText: "swap so the larger block leads",
            },
            {
              kind: "array",
              label: "children after sort",
              values: ["1100", "10"],
              states: { 0: "found", 1: "visited" },
            },
          ],
        },
        {
          title: "Wrap the outer block",
          body:
            "Join the sorted children - `110010` - and wrap: `1 + 110010 + 0 = 11100100`. That block is appended to the root list, which now holds the finished answer.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "1 + 110010",
              op: "+",
              right: "0",
              result: "11100100",
              verdict: "match",
              verdictText: "the whole string is one block",
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "['11100100']", state: "found" }],
              topLabel: "root",
            },
          ],
        },
        {
          title: "Sort the root and return",
          body:
            "Finally the loop is over: pop the root list, sort it (only one block) and join it. The stack did the whole job in a single pass over `s`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "root children",
              entries: [{ key: "11100100", value: "the only top-level block", state: "found" }],
            },
            { kind: "answer", label: "return", value: "11100100", sub: "one pass, stack of child lists" },
          ],
        },
      ],
    },
    {
      id: "recursive-sort",
      name: "Recursive split + sort",
      tagline: "The optimal shape: split into primitive blocks, solve each inside, then sort the blocks descending.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "parts, bal, start = [], 0, 0",
        "for i, ch in enumerate(s):",
        "    bal += +1 for '1', -1 for '0'",
        "    if bal == 0:                  # primitive block [start..i]",
        "        inner = solve(s[start+1:i])",
        "        parts.append('1' + inner + '0')",
        "        start = i + 1",
        "parts.sort(largest first)",
        "return ''.join(parts)",
      ],
      code: `def make_largest_special(s):
    parts, bal, start = [], 0, 0
    for i, ch in enumerate(s):
        bal += 1 if ch == "1" else -1
        if bal == 0:
            inner = make_largest_special(s[start + 1:i])
            parts.append("1" + inner + "0")
            start = i + 1
    parts.sort(reverse=True)
    return "".join(parts)`,
      steps: [
        {
          title: "Scan the balance",
          body:
            "The same balance trick, now as the core of the algorithm: `1` is +1, `0` is -1. A zero means a primitive block just ended, and the outer `1`/`0` of that block are a shell around a smaller balanced string.\n\nFor `11011000` the balance is 1, 2, 1, 2, 3, 2, 1, 0: one crossing, at index 7.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "balance trace",
              rows: [
                ["i", 0, 1, 2, 3, 4, 5, 6, 7],
                ["ch", "1", "1", "0", "1", "1", "0", "0", "0"],
                ["bal", 1, 2, 1, 2, 3, 2, 1, 0],
              ],
              states: { "2,7": "found" },
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1", "1", "0", "0", "0"],
              states: { 7: "active" },
              pointers: [{ name: "i", index: 7, tone: "mint" }],
            },
          ],
        },
        {
          title: "Recurse on the inside",
          body:
            "Because the balance is 0 at index 7, the block spans the whole string. Recurse on `s[1:7] = 101100` - the shell is remembered for later and the inside is solved first.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1", "1", "0", "0", "0"],
              states: { 0: "out", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active", 7: "out" },
              window: { from: 1, to: 6 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('101100')", args: "inside", state: "active" },
                { name: "solve('11011000')", args: "start = 0 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside 101100: two crossings",
          body:
            "Scan `101100`: 1, 0 (crossing at index 1) then 1, 2, 1, 0 (crossing at index 5). Two primitive blocks - `10` and `1100` - are lined up back to back.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "balance trace",
              rows: [
                ["i", 0, 1, 2, 3, 4, 5],
                ["ch", "1", "0", "1", "1", "0", "0"],
                ["bal", 1, 0, 1, 2, 1, 0],
              ],
              states: { "2,1": "found", "2,5": "found" },
            },
            {
              kind: "array",
              label: "inside = 101100",
              chars: true,
              values: ["1", "0", "1", "1", "0", "0"],
              states: { 1: "compare", 5: "compare" },
            },
          ],
        },
        {
          title: "First block: empty inside",
          body:
            "At index 1 the first block closes. Its inside is `s[1:1] = ''`, and `solve('') = ''`. Wrap it: `1 + '' + 0 = 10`, and push it into `parts`.\n\n`start` moves to 2, ready for the next block.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "inside = 101100",
              chars: true,
              values: ["1", "0", "1", "1", "0", "0"],
              states: { 0: "out", 1: "out", 2: "muted" },
              window: { from: 0, to: 1 },
              connectors: [{ from: 0, to: 1, label: "block 10", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('')", args: "returns ''", state: "returning" },
                { name: "solve('101100')", args: "i = 1 · balance 0", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "parts",
              entries: [{ key: "10", value: "1 + '' + 0", state: "new" }],
            },
          ],
        },
        {
          title: "Second block: nested inside",
          body:
            "At index 5 the second block closes: inside is `s[3:5] = 10`. Solving `10` means solving `''` first - the frames show the nesting - and the result is `10`.\n\nWrap it: `1 + 10 + 0 = 1100`, appended after `10`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "inside = 101100",
              chars: true,
              values: ["1", "0", "1", "1", "0", "0"],
              states: { 2: "out", 3: "active", 4: "active", 5: "out" },
              window: { from: 3, to: 4 },
              connectors: [{ from: 2, to: 5, label: "block 1100", tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve('')", args: "inside of 10", state: "active" },
                { name: "solve('10')", args: "inside of 1100", state: "waiting" },
                { name: "solve('101100')", args: "i = 5 · waiting", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "parts",
              entries: [
                { key: "10", value: "from block 1" },
                { key: "1100", value: "1 + '10' + 0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort the blocks descending",
          body:
            "The inner call now sorts its blocks. Compare `10` with `1100`: both start with `1`, then `0 < 1`, so `1100` is larger and goes first.\n\nJoin the sorted list: `1100` + `10` = `110010` - that is the return value of `solve('101100')`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "10",
              op: "<",
              right: "1100",
              result: "True",
              verdict: "too-small",
              verdictText: "1100 must come first",
            },
            {
              kind: "array",
              label: "sorted parts",
              values: ["1100", "10"],
              states: { 0: "found", 1: "visited" },
            },
            {
              kind: "vars",
              items: [{ name: "join", value: "110010", state: "found" }],
            },
          ],
        },
        {
          title: "Outer shell: 1 + 110010 + 0",
          body:
            "Back in the top call, `inner = 110010` and it gets wrapped: `1 + 110010 + 0 = 11100100`.\n\nThe top-level `parts` now holds a single block, so sorting it is trivial.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "1 + 110010",
              op: "+",
              right: "0",
              result: "11100100",
              verdict: "match",
              verdictText: "shell around the solved inside",
            },
            {
              kind: "hash",
              label: "top-level parts",
              entries: [{ key: "11100100", value: "only block", state: "found" }],
            },
          ],
        },
        {
          title: "Return 11100100",
          body:
            "Join the sorted parts and return. Each level sorts its own blocks, which is exactly the freedom the allowed swaps give - so the result is optimal.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "11100100", sub: "O(n²) worst case · O(n) space" },
          ],
        },
      ],
    },
  ],
};
