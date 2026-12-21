import type { Lesson } from "../../lib/types";

export const oneThreeTwoPattern: Lesson = {
  question: 456,
  statement:
    "Given an array of integers `nums`, return `true` if it contains a 132 pattern: indices `i < j < k` with `nums[i] < nums[k] < nums[j]`. Otherwise return `false`.",
  example: {
    input: "nums = [3, 1, 4, 2]",
    output: "true",
    explanation: "1 < 2 < 4 at indices 1 < 2 < 3 - the shape 1, 3, 2 in value order.",
  },
  tags: ["Array", "Stack", "Monotonic Stack"],
  approaches: [
    {
      id: "brute-triples",
      name: "Brute force triples",
      tagline: "Test every ordered triple i < j < k against both inequalities.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "n = len(nums)",
        "for i in range(n - 2):",
        "    for j in range(i + 1, n - 1):",
        "        for k in range(j + 1, n):",
        "            if nums[i] < nums[k] and nums[k] < nums[j]:",
        "                return True",
        "return False",
      ],
      code: `def find132pattern(nums):
    n = len(nums)
    for i in range(n - 2):
        for j in range(i + 1, n - 1):
            for k in range(j + 1, n):
                if nums[i] < nums[k] and nums[k] < nums[j]:
                    return True
    return False`,
      steps: [
        {
          title: "Enumerate every triple i < j < k",
          body:
            "A 132 pattern is three positions in order whose values read low, high, middle - the shape 1-3-2. The literal solution: enumerate every ordered triple and test the two inequalities.\n\nWith n = 4 there are C(4, 3) = 4 triples.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "triples", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Triple (0,1,2): is 3 < 4?",
          body:
            "Start with i = 0, j = 1, k = 2 - values 3, 1, 4. The code checks `nums[i] < nums[k]` first: 3 < 4 is true.\n\nOnly the first half is decided; the second comparison runs next.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
              connectors: [{ from: 0, to: 2, label: "3 < 4", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "4",
              result: "True",
              verdictText: "first test passes - now the second",
            },
          ],
        },
        {
          title: "Then 4 < 1? No → reject",
          body:
            "Now `nums[k] < nums[j]`: 4 < 1 is false, so this triple fails even though the first test passed.\n\nBoth tests must hold - `and` requires the second one too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 0: "active", 1: "active", 2: "compare" },
              pointers: [
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
              connectors: [{ from: 2, to: 1, label: "4 < 1?", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "4 is not below 1 - not a 132",
            },
          ],
        },
        {
          title: "Triple (0,1,3): is 3 < 2?",
          body:
            "k advances: values 3, 1, 2. The first test `3 < 2` already fails, so the second is never even evaluated.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 0: "active", 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 3, tone: "muted" },
              ],
              connectors: [{ from: 0, to: 3, label: "3 < 2?", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "3 is not below 2 → reject",
            },
          ],
        },
        {
          title: "Triple (0,2,3): is 3 < 2?",
          body:
            "j advances too: values 3, 4, 2. Again `3 < 2` fails immediately.\n\nThree triples down, one to go.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 0: "active", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
                { name: "k", index: 3, tone: "muted" },
              ],
              connectors: [{ from: 0, to: 3, label: "3 < 2?", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "same miss → next triple",
            },
          ],
        },
        {
          title: "Triple (1,2,3): is 1 < 2?",
          body:
            "Last triple: values 1, 4, 2. First test: 1 < 2 is true - the potential '1' really is below the potential '2'.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 1: "active", 2: "active", 3: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
                { name: "k", index: 3, tone: "muted" },
              ],
              connectors: [{ from: 1, to: 3, label: "1 < 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdictText: "first test passes",
            },
          ],
        },
        {
          title: "Then 2 < 4 → return True",
          body:
            "Second test: `nums[k] < nums[j]` is 2 < 4 - true. Both hold, so 1 < 2 < 4 at indices 1 < 2 < 3 is a 132 pattern: return True.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why [1, 2, 3, 4] returns False",
            text: "In an increasing array every triple has nums[j] < nums[k], so the second test nums[k] < nums[j] can never pass. All C(n, 3) triples are rejected and the loop returns False.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 1: "found", 2: "found", 3: "found" },
              connectors: [{ from: 1, to: 3, label: "1 < 2 < 4", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "both tests pass → return True",
            },
            { kind: "answer", label: "return", value: "true", sub: "[3, 1, 4, 2] contains 1 < 2 < 4" },
          ],
        },
      ],
    },
    {
      id: "prefix-min",
      name: "Fix j + prefix minimum",
      tagline: "For each '3', remember the smallest value on its left, then scan for a '2' in between.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "min_left = nums[0]",
        "for j in range(1, n - 1):",
        "    min_left = min(min_left, nums[j - 1])",
        "    for k in range(j + 1, n):",
        "        if min_left < nums[k] < nums[j]:",
        "            return True",
        "return False",
      ],
      code: `def find132pattern(nums):
    min_left = nums[0]
    for j in range(1, len(nums) - 1):
        min_left = min(min_left, nums[j - 1])
        for k in range(j + 1, len(nums)):
            if min_left < nums[k] < nums[j]:
                return True
    return False`,
      steps: [
        {
          title: "Fix the '3', keep the best '1'",
          body:
            "For a fixed j (the '3'), the best i is the smallest value left of j - a smaller '1' always fits under more candidates for '2'. So keep a running prefix minimum instead of rescanning i.\n\nThen only k has to be scanned for a value strictly between `min_left` and `nums[j]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "vars", items: [{ name: "min_left", value: "3" }] },
          ],
        },
        {
          title: "j = 1: min_left = min(3, 3) = 3",
          body:
            "Before scanning k, refresh the smallest value left of j: min(3, nums[0] = 3) stays 3.\n\nThis is a computation, not a decision - it just updates `min_left`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              label: "prefix minimum",
              left: "min(3, 3)",
              op: "→",
              right: "min_left",
              result: "3",
            },
          ],
        },
        {
          title: "k = 2: is 3 < 4?",
          body:
            "Now scan k to the right of j. First half of the condition: `min_left < nums[k]` is 3 < 4 - true.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "3 < 4", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "<", right: "4", result: "True", verdictText: "first test passes" },
          ],
        },
        {
          title: "Then 4 < 1? No → next k",
          body:
            "Second half: `nums[k] < nums[j]` is 4 < 1 - false. This k cannot be the '2', so the inner loop advances.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 1, label: "4 < 1?", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "4 is not below nums[j] = 1",
            },
          ],
        },
        {
          title: "k = 3: is 3 < 2? No → next j",
          body:
            "k = 3, value 2: the first test `3 < 2` fails immediately. The inner loop ends and j moves on.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "j", index: 1 },
                { name: "k", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "3 < 2?", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "already fails the first test",
            },
          ],
        },
        {
          title: "j = 2: min_left = min(3, 1) = 1",
          body:
            "This is why the prefix minimum pays off: `nums[1] = 1` is smaller than everything seen before, so 1 becomes the best possible '1' for every j to its right - updated in O(1), with no rescan.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "calc",
              label: "prefix minimum",
              left: "min(3, 1)",
              op: "→",
              right: "min_left",
              result: "1",
              verdict: "match",
              verdictText: "new best '1'",
            },
            { kind: "vars", items: [{ name: "min_left", value: "1", state: "found" }, { name: "j", value: "2" }] },
          ],
        },
        {
          title: "k = 3: 1 < 2 < 4 → return True",
          body:
            "k = 3: first `1 < 2` - true; then `2 < 4` - true. Both hold, so min_left (index 1) < nums[k] (index 3) < nums[j] (index 2) is a 132 pattern.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why [1, 2, 3, 4] returns False",
            text: "min_left stays 1, but in an increasing array nums[k] < nums[j] never holds for k > j, so every pair (j, k) is rejected and the method returns False.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 1: "found", 2: "found", 3: "found" },
              connectors: [{ from: 1, to: 3, label: "1 < 2 < 4", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "min_left < nums[k]",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack from the right",
      tagline: "Scan backwards, keep the best '2' seen so far, and stop at the first value below it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'two = float("-inf")',
        "stack = []",
        "for i in range(n - 1, -1, -1):",
        "    if nums[i] < two:",
        "        return True",
        "    while stack and stack[-1] < nums[i]:",
        "        two = stack.pop()",
        "    stack.append(nums[i])",
        "return False",
      ],
      code: `def find132pattern(nums):
    two = float("-inf")
    stack = []
    for i in range(len(nums) - 1, -1, -1):
        if nums[i] < two:
            return True
        while stack and stack[-1] < nums[i]:
            two = stack.pop()
        stack.append(nums[i])
    return False`,
      steps: [
        {
          title: "Scan from the right with a stack",
          body:
            "Right-to-left makes the pattern easy to guarantee: if a big value is to the left of a smaller one, that pair is already a '3' followed by a '2' - and any '1' still further left completes the pattern.\n\nThe stack keeps decreasing '3' candidates (bottom = biggest). `two` is the best '2' so far: the largest value whose left side already contains something bigger.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "two", value: "−∞" }] },
          ],
        },
        {
          title: "i = 3, value 2: is 2 < −∞?",
          body:
            "The return check comes first: `nums[i] < two` would mean a complete 1 < 2 < 3 with this i as the '1'. 2 < −∞ is false.\n\nNo decision yet - the stack part runs next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "−∞",
              result: "False",
              verdictText: "nothing to beat yet",
            },
          ],
        },
        {
          title: "Stack empty → push 2",
          body:
            "The while loop asks whether the top is smaller than `nums[i]`, but the stack is empty, so it stops immediately. Push 2: it may become a '3' for something smaller later.\n\nStack: [2].",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 3: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "two", value: "−∞" }] },
          ],
        },
        {
          title: "i = 2, value 4: is 4 < −∞?",
          body:
            "Again the pattern check first: 4 < −∞ is false. But 4 is big - watch what it does to the stack.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 2: "active", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }], topLabel: "top" },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "−∞",
              result: "False",
              verdictText: "not below two",
            },
          ],
        },
        {
          title: "While: is top 2 < 4?",
          body:
            "Now the while condition is computed: `stack[-1] < nums[i]` is 2 < 4 - true. The top of the stack is smaller than the current value, so it is about to be popped.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 2: "active", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "2", state: "compare" }], topLabel: "top" },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "4",
              result: "True",
              verdictText: "top is smaller → pop it",
            },
          ],
        },
        {
          title: "Pop 2 → two = 2",
          body:
            "The popped value becomes `two = 2`. Why is that safe? Because 4 sits to its left: index 2 can be the '3' and index 3 the '2' of a future pattern.\n\n`two` only ever grows - each pop leaves the best '2' seen so far.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 2: "active", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "two", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Push 4 → stack [4]",
          body:
            "The while condition is checked again - the stack is empty now - so 4 is pushed as the new '3' candidate.\n\nStack: [4], two = 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "4", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "two", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1, value 1: is 1 < 2?",
          body:
            "At last a value below `two`: 1 < 2. That means 1 (index 1) < 2 (the '2' at index 3) < 4 (the '3' at index 2) - the indices are in the right order because we scan right to left.\n\nReturn True immediately.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 3, label: "1 < 2 < 4", tone: "mint" }],
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "a '1' below the best '2' → 132 found",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The function exits as soon as the first valid pattern is found - no need to keep scanning.\n\nEach index is pushed once and popped at most once, so the whole scan is O(n).",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Why [1, 2, 3, 4] returns False",
            text: "Nothing is ever popped: the stack just grows to [4, 3, 2, 1], two stays −∞, and every nums[i] < two check fails. The loop ends and returns False.",
          },
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space · [1, 2, 3, 4] would return false" },
          ],
        },
      ],
    },
  ],
};
