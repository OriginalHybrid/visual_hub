import type { Lesson } from "../../lib/types";

export const removeKDigits: Lesson = {
  question: 402,
  statement:
    "Given a non-negative integer `num` as a string and an integer `k`, remove `k` digits so that the resulting number is the smallest possible. The remaining digits keep their original order, the result has no leading zeros (except `0` itself) and is returned as a string.",
  example: {
    input: 'num = "1432219", k = 3',
    output: '"1219"',
    explanation: 'Dropping the 4, the 3 and the 2 before the 1 turns 1432219 into 1219.',
  },
  tags: ["String", "Stack", "Greedy", "Monotonic Stack"],
  approaches: [
    {
      id: "try-every-deletion",
      name: "Try every deletion",
      tagline: "Remove one digit at a time - each round keeps the smallest string obtainable with one more deletion.",
      time: "O(k · n²)",
      space: "O(n)",
      pseudocode: [
        "repeat k times:",
        "    best = num without its first digit",
        "    for i in 1..len(num)-1:",
        "        cand = num without digit i",
        "        if cand < best:",
        "            best = cand",
        "    num = best",
        'return num without leading zeros (or "0")',
      ],
      code: `def remove_k_digits(num, k):
    for _ in range(k):
        best = num[1:]
        for i in range(1, len(num)):
            cand = num[:i] + num[i + 1:]
            if cand < best:
                best = cand
        num = best
    return num.lstrip('0') or '0'`,
      steps: [
        {
          title: "Remove one digit, three times",
          body:
            "The most literal reading: removing k digits is removing one digit k times. In each round try **every** position, keep the smallest result, and continue with it.\n\nAll candidates of a round have the same length, so comparing them as strings is exactly comparing them as numbers - no `int()` conversion needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
            },
            { kind: "vars", items: [{ name: "k", value: "3" }, { name: "rounds left", value: "3" }] },
          ],
        },
        {
          title: "Round 1: seven candidates",
          body:
            "Deleting each index of `1432219` gives seven strings of length 6. `best` starts as the deletion of index 0 and every other candidate is compared against the best so far.\n\nWhere two deletions give the same string (`143219` twice) both are listed - the choice does not matter yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              caption: "each index is tried once",
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "delete 0", value: "432219" },
                { key: "delete 1", value: "132219" },
                { key: "delete 2", value: "142219" },
                { key: "delete 3", value: "143219" },
                { key: "delete 4", value: "143219" },
                { key: "delete 5", value: "143229" },
                { key: "delete 6", value: "143221" },
              ],
            },
          ],
        },
        {
          title: "Round 1 winner: 132219",
          body:
            "The smallest candidate is `132219` - it deletes the `4`. Compare it with the runner-up: both start with `1`, but at index 1 `3 < 4`, so `132219 < 142219`.\n\n`num = best` and round 2 starts from `132219`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "num before",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 1: "out" },
              caption: "the 4 is deleted",
            },
            {
              kind: "calc",
              left: '"132219"',
              op: "<",
              right: '"142219"',
              result: "True",
              verdict: "match",
              verdictText: "smallest candidate → best",
            },
            { kind: "vars", items: [{ name: "num", value: '"132219"' }] },
          ],
        },
        {
          title: "Round 2: six candidates",
          body:
            "Delete each index of `132219`. The deletion at index 1 (the `3`) yields `12219` - the smallest of the six.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "3", "2", "2", "1", "9"],
              caption: "each index is tried once",
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "delete 0", value: "32219" },
                { key: "delete 1", value: "12219" },
                { key: "delete 2", value: "13219" },
                { key: "delete 3", value: "13219" },
                { key: "delete 4", value: "13229" },
                { key: "delete 5", value: "13221" },
              ],
            },
          ],
        },
        {
          title: "Round 2 winner: 12219",
          body:
            "`12219` beats every other candidate: it is the only one whose second digit is `2`. `num = best`, one round left.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "num before",
              chars: true,
              values: ["1", "3", "2", "2", "1", "9"],
              states: { 1: "out" },
              caption: "the 3 is deleted",
            },
            {
              kind: "calc",
              left: '"12219"',
              op: "<",
              right: '"13219"',
              result: "True",
              verdict: "match",
              verdictText: "smallest candidate → best",
            },
            { kind: "vars", items: [{ name: "num", value: '"12219"' }] },
          ],
        },
        {
          title: "Round 3: five candidates",
          body:
            "Delete each index of `12219`. Two deletions - either `2` - produce the same minimum `1219`, so the winner is unambiguous even though the index is not.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "2", "1", "9"],
              caption: "each index is tried once",
            },
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "delete 0", value: "2219" },
                { key: "delete 1", value: "1219" },
                { key: "delete 2", value: "1219" },
                { key: "delete 3", value: "1229" },
                { key: "delete 4", value: "1221" },
              ],
            },
          ],
        },
        {
          title: "Round 3 winner: 1219",
          body:
            "`1219` beats `1221` at the third digit (`1 < 2`), and all others are larger. After the third round `num = 1219` - k rounds are done.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "num before",
              chars: true,
              values: ["1", "2", "2", "1", "9"],
              states: { 1: "out" },
              caption: "one of the two 2s is deleted",
            },
            {
              kind: "calc",
              left: '"1219"',
              op: "<",
              right: '"1221"',
              result: "True",
              verdict: "match",
              verdictText: "smallest candidate → best",
            },
            { kind: "vars", items: [{ name: "num", value: '"1219"' }, { name: "k", value: "0" }] },
          ],
        },
        {
          title: "Strip zeros and return",
          body:
            "`num.lstrip('0')` removes any leading zeros the deletions exposed, and `or '0'` keeps a single zero when nothing is left (for `num = '10', k = 2` the result is `0`). Here there are no leading zeros: return `1219`.\n\nThe cost is the problem: k rounds × n candidates × O(n) string work = O(k·n²). The next approach scans once per removal instead of trying every position; the last one scans only once in total.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "2", "1", "9"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"1219"', sub: "O(k·n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-peak",
      name: "Greedy: drop the first peak",
      tagline: "Scan left to right and remove the first digit that is bigger than its right neighbour.",
      time: "O(k · n)",
      space: "O(n)",
      pseudocode: [
        "digits = list(num)",
        "repeat k times:",
        "    i = 0",
        "    while i < len(digits)-1 and digits[i] <= digits[i+1]:",
        "        i += 1",
        "    remove digits[i]",
        'return joined digits without leading zeros (or "0")',
      ],
      code: `def remove_k_digits(num, k):
    digits = list(num)
    for _ in range(k):
        i = 0
        while i < len(digits) - 1 and digits[i] <= digits[i + 1]:
            i += 1
        digits.pop(i)
    return ''.join(digits).lstrip('0') or '0'`,
      steps: [
        {
          title: "A peak is a digit to drop",
          body:
            "Instead of trying every deletion, scan left to right and stop at the first place where `digits[i] > digits[i+1]`. Dropping that first descending digit always gives the smallest one-deletion number: deleting further right leaves the `big, small` inversion in place, and deleting further left keeps an even bigger digit in front.\n\nIf the digits never decrease, the last digit is removed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
            },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "i = 0: 1 ≤ 4 → keep scanning",
          body:
            "Compare the first pair: `digits[0] = 1` and `digits[1] = 4`. `1 <= 4` is True, so this is not a peak and `i` advances to 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "≤", right: "4", result: "True", verdictText: "not a peak → i = 1" },
          ],
        },
        {
          title: "i = 1: 4 ≤ 3 is False → peak",
          body:
            "Now `4 <= 3` is False: the digits decrease here, so the while stops with `i = 1`. The digit 4 is bigger than the one after it - deleting 4 turns the prefix `14` into `13`, strictly smaller, and no deletion further right can repair that prefix.\n\nThis is the peak. The next step removes it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "4", op: "≤", right: "3", result: "False", verdictText: "loop stops → i = 1 is the peak" },
          ],
        },
        {
          title: "Remove 4 → k = 2",
          body:
            "`digits.pop(1)` drops the 4: `[1, 4, 3, 2, 2, 1, 9]` becomes `[1, 3, 2, 2, 1, 9]`. One removal done, `k = 2` left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "before",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 1: "out" },
            },
            {
              kind: "array",
              label: "after",
              chars: true,
              values: ["1", "3", "2", "2", "1", "9"],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "Round 2: 3 > 2 → remove 3",
          body:
            "Scan `[1, 3, 2, 2, 1, 9]`: `1 ≤ 3` advances, then `3 ≤ 2` is False - a peak. Pop it → `[1, 2, 2, 1, 9]`, `k = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "3", "2", "2", "1", "9"],
              states: { 0: "visited", 1: "out", 2: "active" },
            },
            { kind: "calc", left: "3", op: "≤", right: "2", result: "False", verdictText: "peak → pop" },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "Round 3: 2 > 1 → remove 2",
          body:
            "Scan `[1, 2, 2, 1, 9]`: `1 ≤ 2`, `2 ≤ 2`, then `2 ≤ 1` is False - a peak at index 2. Pop it → `[1, 2, 1, 9]`, and `k = 0` ends the loop.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "2", "1", "9"],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "active" },
            },
            { kind: "calc", left: "2", op: "≤", right: "1", result: "False", verdictText: "peak → pop" },
            { kind: "vars", items: [{ name: "k", value: "0" }] },
          ],
        },
        {
          title: "Join and return 1219",
          body:
            "`''.join([1, 2, 1, 9])` is `'1219'` and there are no leading zeros to strip - return `1219`.\n\nEach round scans at most n digits and pops once: O(k·n). The stack version below does it in a single pass.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "1", "9"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"1219"', sub: "O(k·n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "Keep the digits increasing in a stack - pop a bigger top for every smaller digit that arrives.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for d in num:",
        "    while k > 0 and stack and stack[-1] > d:",
        "        pop stack",
        "        k -= 1",
        "    push d",
        "if k > 0: drop the last k digits",
        'return joined stack without leading zeros (or "0")',
      ],
      code: `def remove_k_digits(num, k):
    stack = []
    for d in num:
        while k and stack and stack[-1] > d:
            stack.pop()
            k -= 1
        stack.append(d)
    if k:
        stack = stack[:-k]
    return ''.join(stack).lstrip('0') or '0'`,
      steps: [
        {
          title: "One pass, a monotonic stack",
          body:
            "The greedy scan pops a peak and then restarts from the left - the stack avoids that restart. Keep the chosen digits in a stack that stays **increasing** from bottom to top: when a new digit is smaller than the top, the top is a peak and can be popped immediately.\n\nEach digit is pushed once and popped at most once, so the whole pass is O(n).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              pointers: [{ name: "d", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "d = 1: empty stack → push",
          body:
            "The while guard reads `k` first (3, truthy) and then `stack` - empty, so False. There is nothing to compare, push `1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 0: "active" },
              pointers: [{ name: "d", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "d = 4: 1 > 4 is False",
          body:
            "Compare the top with the new digit: `stack[-1] = 1` and `d = 4`, and `1 > 4` is False. An increasing stack is exactly what we want, so push `4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 1: "active" },
              pointers: [{ name: "d", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "1", op: ">", right: "4", result: "False" },
          ],
        },
        {
          title: "d = 3: 4 > 3 is True",
          body:
            "Now `stack[-1] = 4 > 3` - the top is a peak. Nothing has been popped yet: the condition is only being evaluated. Because `k = 3 > 0` too, the pop is allowed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 2: "active" },
              pointers: [{ name: "d", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "4", state: "compare" }],
              topLabel: "top",
            },
            { kind: "calc", left: "4", op: ">", right: "3", result: "True" },
          ],
        },
        {
          title: "Pop 4 → k = 2, push 3",
          body:
            "`stack.pop()` removes the 4 and `k` drops to 2. The while re-checks: `1 > 3` is False, so it stops and `3` is pushed.\n\nThe popped 4 is exactly the peak the greedy approach would have found by rescanning.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 1: "out", 2: "active" },
              pointers: [{ name: "d", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "3", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "1", op: ">", right: "3", result: "False", verdictText: "stop popping → push 3" },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "d = 2: 3 > 2 is True",
          body:
            "`stack[-1] = 3 > 2` - another peak on top - and `k = 2` is still positive, so a pop is allowed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 3: "active" },
              pointers: [{ name: "d", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "3", state: "compare" }],
              topLabel: "top",
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
          ],
        },
        {
          title: "Pop 3 → k = 1, push 2",
          body:
            "Pop the 3, `k = 1`; the re-check `1 > 2` is False → push 2. The stack is `[1, 2]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "d", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False", verdictText: "stop popping → push 2" },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "d = 2: 2 > 2 is False",
          body:
            "Equal digits are not a peak: popping would not shrink the number, and `2 > 2` is False. Push the second 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 4: "active" },
              pointers: [{ name: "d", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "d = 1: 2 > 1 is True",
          body:
            "The last `1` is smaller than the top `2`. One more pop is allowed because `k = 1 > 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 5: "active" },
              pointers: [{ name: "d", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "2", state: "compare" }],
              topLabel: "top",
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True" },
          ],
        },
        {
          title: "Pop 2 → k = 0, push 1",
          body:
            "Pop the top 2 and `k` becomes 0. The while re-check starts with `k` - 0 is falsy - so it stops before even looking at the stack, and `1` is pushed.\n\nNo deletions are left.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 4: "out", 5: "active" },
              pointers: [{ name: "d", index: 5 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "2" }, { value: "1", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0", state: "found" },
                { name: "while", value: "False → push" },
              ],
            },
          ],
        },
        {
          title: "d = 9: k = 0 → just push",
          body:
            "With `k = 0` the while short-circuits on its first operand for every remaining digit, so `9` is simply appended. Stack: `[1, 2, 1, 9]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "4", "3", "2", "2", "1", "9"],
              states: { 6: "active" },
              pointers: [{ name: "d", index: 6 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "1" }, { value: "9", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "k = 0 → join and return",
          body:
            "After the loop `k` is 0, so `if k:` is False and nothing is truncated. `''.join(stack)` is `'1219'` and `lstrip('0')` changes nothing - return `1219`.\n\nFor `num = '10', k = 2` the stack would end as `[0]` with `k = 1`: `stack[:-1]` drops the 0, and `or '0'` still returns `0`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack (final)",
              items: [{ value: "1", state: "found" }, { value: "2", state: "found" }, { value: "1", state: "found" }, { value: "9", state: "found" }],
            },
            { kind: "answer", label: "return", value: '"1219"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
