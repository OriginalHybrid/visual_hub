import type { Lesson } from "../../lib/types";

export const verifyPreorderSerialization: Lesson = {
  question: 331,
  statement:
    "One way to serialize a binary tree is to walk it in preorder: write each node's value, then its left subtree, then its right subtree, with `#` marking a null child, all joined by commas. Given the string `preorder`, return `true` if it is a valid serialization of exactly one binary tree.",
  example: {
    input: 'preorder = "9,3,4,#,#,1,#,#,2,#,6,#,#"',
    output: "true",
    explanation:
      "9 has left subtree 3 (children 4 and 1) and right child 2 (left child #, right child 6). Every value has exactly two children and nothing is left over.",
  },
  tags: ["String", "Stack", "Tree"],
  approaches: [
    {
      id: "stack-collapse",
      name: "Stack collapse",
      tagline: "Push every token; whenever the top three are node, #, #, pop them and push a single #.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for token in preorder.split(','):",
        "    stack.append(token)",
        "    while top three are node, #, #:",
        "        pop three, push '#'",
        "return stack == ['#']",
      ],
      code: `def is_valid(preorder):
    stack = []
    for token in preorder.split(","):
        stack.append(token)
        while len(stack) >= 3 and stack[-1] == stack[-2] == "#" and stack[-3] != "#":
            stack.pop()
            stack.pop()
            stack.pop()
            stack.append("#")
    return stack == ["#"]`,
      steps: [
        {
          title: "Start: empty stack, 13 tokens",
          body:
            "Split the string on commas and push tokens one by one. A serialization is valid exactly when the final stack is `[\"#\"]` - one null placeholder that absorbed the whole tree.\n\nThe stack reads bottom-to-top, so the newest token is always on top.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"] },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "Push 9, 3, 4",
          body:
            "Every token is pushed as it arrives. Three values in a row means three nodes whose children are still unresolved: the stack is `9, 3, 4`.\n\nNo `#` has arrived yet, so nothing can collapse.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "stack", label: "stack", items: [{ value: "9" }, { value: "3" }, { value: "4", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Push # → 4 has a null left child",
          body:
            "The fourth token is `#`. Push it: the top of the stack is now `#`, sitting right above 4.\n\nA single `#` is not enough to collapse - we need two in a row on top.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "stack", label: "stack", items: [{ value: "9" }, { value: "3" }, { value: "4" }, { value: "#", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Push # → top three: 4, #, #",
          body:
            "Another `#`. Now check the while condition: the top three items are `4, #, #` - a value followed by two nulls.\n\nThat is exactly a leaf: 4's left and right children are both null. The condition also checks `stack[-3] != \"#\"`, so three nulls in a row never collapse.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "9" },
                { value: "3" },
                { value: "4", state: "active" },
                { value: "#", state: "compare" },
                { value: "#", state: "compare" },
              ],
              topLabel: "top three = 4, #, #",
            },
          ],
        },
        {
          title: "Collapse 4, #, # into #",
          body:
            "Pop the three items and push a single `#`. The leaf 4 is fully described, so from its parent's point of view it is just a null subtree.\n\nStack: `9, 3, #`. The while re-checks: top three are `9, 3, #` - not a node followed by two nulls, so it stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "stack", label: "stack", items: [{ value: "9" }, { value: "3" }, { value: "#", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "Push 1, #, # → top three: 1, #, #",
          body:
            "The next tokens are `1`, `#`, `#`. After pushing all three the top is again a value followed by two nulls - 1 is a leaf.\n\nNote that 1 is 3's right child, so collapsing 1 will complete 3 as well.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "9" },
                { value: "3" },
                { value: "#" },
                { value: "1", state: "active" },
                { value: "#", state: "compare" },
                { value: "#", state: "compare" },
              ],
              topLabel: "top three = 1, #, #",
            },
          ],
        },
        {
          title: "Collapse 1 → #",
          body:
            "Pop `1, #, #` and push `#`. Stack: `9, 3, #, #`.\n\nAnd look - the top three are now `3, #, #`, so the while fires again immediately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "9" }, { value: "3", state: "active" }, { value: "#", state: "compare" }, { value: "#", state: "compare" }],
              topLabel: "top three = 3, #, #",
            },
          ],
        },
        {
          title: "Collapse 3 → #",
          body:
            "Pop `3, #, #` and push `#`. The whole left subtree of 9 is now the single placeholder `#`.\n\nStack: `9, #`. Only two items remain, so `len(stack) >= 3` is false and the while stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
            },
            { kind: "stack", label: "stack", items: [{ value: "9" }, { value: "#", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "Push 2, #, 6, #, # → top three: 6, #, #",
          body:
            "The rest of the string: `2` is 9's right child, `#` is 2's left child, `6` is 2's right child, then `#` and `#` close 6.\n\nStack: `9, #, 2, #, 6, #, #` - top three `6, #, #` → collapse.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tokens",
              chars: true,
              values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "visited",
                9: "visited",
                10: "visited",
                11: "visited",
                12: "visited",
              },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "9" },
                { value: "#" },
                { value: "2" },
                { value: "#" },
                { value: "6", state: "active" },
                { value: "#", state: "compare" },
                { value: "#", state: "compare" },
              ],
              topLabel: "top three = 6, #, #",
            },
          ],
        },
        {
          title: "Collapse 6 → #",
          body:
            "Pop `6, #, #` and push `#`. Stack: `9, #, 2, #, #`.\n\nTop three: `2, #, #` - 2 is a leaf too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "9" }, { value: "#" }, { value: "2", state: "active" }, { value: "#", state: "compare" }, { value: "#", state: "compare" }],
              topLabel: "top three = 2, #, #",
            },
          ],
        },
        {
          title: "Collapse 2 → #",
          body:
            "Pop `2, #, #` and push `#`. Stack: `9, #, #`.\n\nTop three: `9, #, #` - the root is a leaf from the stack's point of view, so one last collapse is coming.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "9", state: "active" }, { value: "#", state: "compare" }, { value: "#", state: "compare" }],
              topLabel: "top three = 9, #, #",
            },
          ],
        },
        {
          title: "Collapse 9 → [#] → true",
          body:
            "Pop `9, #, #` and push `#`. Stack: `[#]` - the entire tree folded into one null placeholder. No more tokens, so the loop ends.\n\nThe final check `stack == [\"#\"]` holds: return `true`. An invalid string leaves something else behind - `\"1,#\"` ends as `[1, #]`, so it returns `false`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "#", state: "found" }], topLabel: "top" },
            { kind: "answer", label: "return", value: "true", sub: "one # absorbed the whole tree" },
          ],
        },
      ],
    },
    {
      id: "recursive-descent",
      name: "Recursive descent",
      tagline: "parse() consumes one token; a value recurses for its left and right child, a # returns True.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "tokens = preorder.split(',')",
        "i = 0",
        "parse():",
        "    if no token left: return False",
        "    token = tokens[i]; i += 1",
        "    if token == '#': return True",
        "    return parse() and parse()   # left, then right",
        "return parse() and i == len(tokens)",
      ],
      code: `def is_valid(preorder):
    tokens = preorder.split(",")
    i = 0
    def parse():
        nonlocal i
        if i == len(tokens):
            return False
        token = tokens[i]
        i += 1
        if token == "#":
            return True
        return parse() and parse()
    return parse() and i == len(tokens)`,
      steps: [
        {
          title: "Set up: tokens and i = 0",
          body:
            "Recursion fits the definition directly: a serialization is valid if it parses a root and leaves nothing over. `parse()` consumes one token - a `#` returns True, a value recursively parses its left and right subtree.\n\n`i` is the read position; the frames widget shows the call stack with the running call on top.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"] },
            { kind: "frames", label: "call stack", frames: [{ name: "parse()", args: "root", state: "active" }] },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "9 is a value → parse its left child",
          body:
            "Token 9 is not `#`, so the frame evaluates `parse() and parse()` - left first. `i` moves to 1 and the root frame is suspended while the left call runs.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse()", args: "left of 9", state: "active" },
                { name: "parse()", args: "9 · root", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "3 and 4 are values → two more frames",
          body:
            "Token 3 is also a value, so its left child is called next. Token 4, another value, pushes its left child too.\n\nTop to bottom: left of 4 → 4 → 3 → 9. `i = 3`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse()", args: "left of 4", state: "active" },
                { name: "parse()", args: "4", state: "waiting" },
                { name: "parse()", args: "3", state: "waiting" },
                { name: "parse()", args: "9 · root", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "3" }] },
          ],
        },
        {
          title: "#, # complete 4 → 3's right child",
          body:
            "Token `#` at i = 3 is 4's left child - it returns True. Token `#` at i = 4 is 4's right child - it returns True too, so 4 itself returns and its frame disappears.\n\nNow 3 continues with its right child. `i = 5`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse()", args: "right of 3", state: "active" },
                { name: "parse()", args: "3", state: "waiting" },
                { name: "parse()", args: "9 · root", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "5" }] },
          ],
        },
        {
          title: "1, #, # → 1 and 3 return, right of 9 starts",
          body:
            "Token 1 pushes left-of-1, and the two `#` finish it. So 1 returns, 3's right child is done and 3 returns, 9's left child is done - and 9's right child starts.\n\nFrames: right of 9 → 9. `i = 8`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse()", args: "right of 9", state: "active" },
                { name: "parse()", args: "9 · root", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "8" }] },
          ],
        },
        {
          title: "2, # → right of 2 is next",
          body:
            "2 is a value: push its left child. The `#` that follows completes it, so 2's right child is called next.\n\n`i = 10`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse()", args: "right of 2", state: "active" },
                { name: "parse()", args: "2", state: "waiting" },
                { name: "parse()", args: "9 · root", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "10" }] },
          ],
        },
        {
          title: "6, #, # → every frame returns",
          body:
            "6 pushes its left child, and the final two `#` complete 6, then 2, then 9. Every frame returns True and the stack empties.\n\n`i = 13`: all tokens were consumed.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "visited" } },
            { kind: "frames", label: "call stack", frames: [] },
            { kind: "vars", items: [{ name: "i", value: "13", state: "found" }] },
          ],
        },
        {
          title: "parse() succeeded and i == 13 → true",
          body:
            "The root call returned True and no tokens are left, so the serialization is valid: `true`.\n\nOn `\"1,#\"` the left child returns True but the right child finds no token → False. The `i == len(tokens)` check is what catches leftover tokens.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "13 tokens parsed · stack empty" }],
        },
      ],
    },
    {
      id: "slot-counting",
      name: "Slot counting",
      tagline: "Count open child slots: every token fills one, every value opens two. Valid iff no slot is over-filled and none remain.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "slots = 1                    # one slot: the root",
        "for token in preorder.split(','):",
        "    slots -= 1               # this token fills one slot",
        "    if slots < 0: return False",
        "    if token != '#': slots += 2",
        "return slots == 0",
      ],
      code: `def is_valid(preorder):
    slots = 1
    for token in preorder.split(","):
        slots -= 1
        if slots < 0:
            return False
        if token != "#":
            slots += 2
    return slots == 0`,
      steps: [
        {
          title: "One slot for the root",
          body:
            "Think of the tree as slots waiting to be filled. Before reading anything there is exactly one slot: the root.\n\nEvery token fills one slot; a value then opens two slots for its children, a `#` opens none.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"] },
            { kind: "vars", items: [{ name: "slots", value: "1" }] },
          ],
        },
        {
          title: "9 fills the root slot, then opens two",
          body:
            "Read 9: it takes the root slot, `slots = 1 - 1 = 0`. Because 9 is a value, its two children each need a slot: `slots = 0 + 2 = 2`.\n\nA `#` would have left slots at 0 - a single null tree.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited" } },
            { kind: "calc", label: "fill", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "value opens two", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "slots", value: "2", state: "found" }] },
          ],
        },
        {
          title: "3: 2 → 1 → 3",
          body:
            "3 fills one slot (`2 - 1 = 1`) and, being a value, opens two more (`1 + 2 = 3`).\n\nEach value has a net effect of +1 slot.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited" } },
            { kind: "calc", label: "fill", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "value opens two", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "slots", value: "3", state: "found" }] },
          ],
        },
        {
          title: "4: 3 → 2 → 4",
          body:
            "4 fills one slot and opens two: `3 - 1 = 2`, then `2 + 2 = 4`.\n\nFour open slots means four children are still expected somewhere.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited" } },
            { kind: "calc", label: "fill", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "value opens two", left: "2", op: "+", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "slots", value: "4", state: "found" }] },
          ],
        },
        {
          title: "#, #: two slots closed → 2",
          body:
            "A `#` just fills a slot and opens nothing. Two nulls in a row: `4 - 1 = 3`, then `3 - 1 = 2`.\n\nThis is 4's two children - the leaf is fully accounted for.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
            { kind: "calc", label: "# fills one", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", label: "# fills one", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "slots", value: "2", state: "found" }] },
          ],
        },
        {
          title: "1: 2 → 1 → 3",
          body:
            "1 fills a slot and opens two: `2 - 1 = 1`, `1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" } },
            { kind: "calc", label: "fill", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "value opens two", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "slots", value: "3", state: "found" }] },
          ],
        },
        {
          title: "#, #: 3 → 2 → 1",
          body:
            "1's two children are nulls, so two slots close: `3 - 1 = 2`, `2 - 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" } },
            { kind: "calc", label: "# fills one", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "# fills one", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "slots", value: "1", state: "found" }] },
          ],
        },
        {
          title: "2: 1 → 0 → 2",
          body:
            "2 fills the last slot of 9's left side and opens two of its own: `1 - 1 = 0`, `0 + 2 = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" } },
            { kind: "calc", label: "fill", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "value opens two", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "slots", value: "2", state: "found" }] },
          ],
        },
        {
          title: "#: 2 → 1",
          body:
            "2's left child is null: one slot closes, `2 - 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited" } },
            { kind: "calc", label: "# fills one", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "slots", value: "1", state: "found" }] },
          ],
        },
        {
          title: "6: 1 → 0 → 2",
          body:
            "6 fills a slot and opens two: `1 - 1 = 0`, `0 + 2 = 2`. It is 2's right child, so only two slots remain - both for 6.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited" } },
            { kind: "calc", label: "fill", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "value opens two", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "slots", value: "2", state: "found" }] },
          ],
        },
        {
          title: "#, #: 2 → 1 → 0",
          body:
            "6's two children are nulls: `2 - 1 = 1`, `1 - 1 = 0`.\n\nAll 13 tokens are consumed and no slot is left open.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "tokens", chars: true, values: ["9", "3", "4", "#", "#", "1", "#", "#", "2", "#", "6", "#", "#"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "visited" } },
            { kind: "calc", label: "# fills one", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "# fills one", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "slots", value: "0", state: "found" }] },
          ],
        },
        {
          title: "slots == 0 → true",
          body:
            "Return `slots == 0` → `true`: every slot was filled and no child is missing.\n\nThe two failure modes are covered by the two checks - `\"1,#\"` ends with `slots = 1` → false, and `\"#,#,#\"` drives slots to -1, caught by `if slots < 0` → false.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why O(1) space",
            text: "The counter remembers everything: the stack of pending children is summarized by how many slots are open.",
          },
          visual: [{ kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
