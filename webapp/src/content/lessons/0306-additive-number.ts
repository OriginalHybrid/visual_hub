import type { Lesson } from "../../lib/types";

export const additiveNumber: Lesson = {
  question: 306,
  statement:
    "An **additive number** is a digit string that can be split into a sequence of at least three numbers where every number after the first two is the sum of the two before it. Given the digit string `num`, return `true` if it is additive. No number in the sequence may have a leading zero unless it is exactly `0`.",
  example: {
    input: 'num = "112358"',
    output: "true",
    explanation: "1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8 - every number is the sum of the two before it.",
  },
  tags: ["String", "Backtracking"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking over every split",
      tagline: "Recursively try every prefix as the next number and keep only the ones that equal the previous sum.",
      time: "O(n⁴) worst case",
      space: "O(n)",
      pseudocode: [
        "search(start, prev2, prev1, count):",
        "    if start == len(num): return count >= 3",
        "    for end in start+1 .. len(num):",
        "        part = num[start:end]",
        "        if part has a leading zero: break",
        "        cur = int(part)",
        "        if count >= 2 and cur != prev2 + prev1: continue",
        "        if search(end, prev1, cur, count+1): return True",
        "    return False",
        "return search(0, 0, 0, 0)",
      ],
      code: `def is_additive_number(num):
    def search(start, prev2, prev1, count):
        if start == len(num):
            return count >= 3
        for end in range(start + 1, len(num) + 1):
            part = num[start:end]
            if len(part) > 1 and part[0] == '0':
                break
            cur = int(part)
            if count >= 2 and cur != prev2 + prev1:
                continue
            if search(end, prev1, cur, count + 1):
                return True
        return False
    return search(0, 0, 0, 0)`,
      steps: [
        {
          title: "First number: '1'",
          body:
            "The first two numbers of the sequence have nothing to match yet, so the search simply picks prefixes. `end = 1` gives `part = '1'`, `cur = 1`, and it recurses with `prev2 = 0`, `prev1 = 1`, `count = 1`.\n\nWe follow `num = '199100199'`, an official example that forces a backtrack.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "prev2", value: "0" },
                { name: "prev1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Second number: '9'",
          body:
            "Again a free choice: `part = num[1:2] = '9'`. Now `prev2 = 1`, `prev1 = 9`, `count = 2` - from here on every next number must equal the sum of the previous two.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 0: "visited", 1: "active" },
              window: { from: 1, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "prev2", value: "1" },
                { name: "prev1", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Target: 1 + 9 = 10",
          body:
            "Before looking at any next slice, compute what it must equal: `prev2 + prev1 = 1 + 9 = 10`.\n\nNothing is decided yet - the calc is the target that every candidate slice is measured against.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 0: "muted", 1: "muted" },
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "1", op: "+", right: "9", result: "10" },
          ],
        },
        {
          title: "Slice '9' ≠ 10 → skip",
          body:
            "The shortest next slice is `num[2:3] = '9'` → 9. Compare it with the target: 9 ≠ 10, so `continue` moves on to a longer slice.\n\nThe comparison always happens after the sum is known.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 1: "visited", 2: "compare" },
              window: { from: 2, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "9" },
                { name: "target", value: "10" },
                { name: "check", value: "9 ≠ 10", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Every longer slice fails → False",
          body:
            "Longer slices only grow: `'91'` = 91, `'910'` = 910, and so on - none of them equals 10. The loop runs out and this call returns `False`.\n\nA dead end is not an error: it tells the caller to undo its last choice.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 2: "compare", 3: "compare" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "hash",
              label: "candidates vs 10",
              entries: [
                { key: "'9'", value: "9 ≠ 10", state: "muted" },
                { key: "'91'", value: "91 ≠ 10", state: "muted" },
                { key: "'910'", value: "910 ≠ 10", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: second number '99'",
          body:
            "The failed call returned `False`, so the caller's `for` loop moves to `end = 3` → `part = '99'`. This is what *backtracking* means: give up the last choice and try the next candidate.\n\nIt recurses with `prev2 = 1`, `prev1 = 99`, `count = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 0: "visited", 1: "active", 2: "active" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "1" },
                { name: "prev1", value: "99" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Target: 1 + 99 = 100",
          body: "Compute the new target before matching anything: `1 + 99 = 100`. Each candidate slice must now equal exactly 100.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 1: "muted", 2: "muted" },
              window: { from: 2, to: 2 },
            },
            { kind: "calc", left: "1", op: "+", right: "99", result: "100" },
          ],
        },
        {
          title: "'100' matches → recurse",
          body:
            "`num[3:6] = '100'` → 100 equals the target, so the match is accepted and the search recurses with `prev2 = 99`, `prev1 = 100`, `count = 3`.\n\nThe sequence so far: `1 | 99 | 100`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 3: "found", 4: "found", 5: "found" },
              window: { from: 3, to: 5 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "99",
              result: "100",
              verdict: "match",
              verdictText: "'100' = 100",
            },
          ],
        },
        {
          title: "99 + 100 = 199 → '199' matches",
          body: "Next target: `99 + 100 = 199`. The remaining digits are exactly `'199'`, so the match is accepted again.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 6: "found", 7: "found", 8: "found" },
              window: { from: 6, to: 8 },
            },
            {
              kind: "calc",
              left: "99",
              op: "+",
              right: "100",
              result: "199",
              verdict: "match",
              verdictText: "'199' = 199",
            },
          ],
        },
        {
          title: "End reached with 4 numbers → True",
          body:
            "The recursion now starts at index 9, the end of the string. Four numbers were collected and 4 ≥ 3, so return `True` - and every caller passes it straight up.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "1 | 99 | 100 | 199" },
          ],
        },
      ],
    },
    {
      id: "fix-first-two",
      name: "Fix the first two, then extend",
      tagline: "The first two cuts decide everything: once they are fixed, the rest of the sequence is forced.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "for i in 1 .. n-1:",
        "    for j in i+1 .. n-1:",
        "        a, b = num[:i], num[i:j]",
        "        if a or b has a leading zero: continue",
        "        x, y, k = int(a), int(b), j",
        "        while k < n:",
        "            x, y = y, x + y",
        "            s = str(y)",
        "            if not num.startswith(s, k): break",
        "            k += len(s)",
        "        if k == n: return True",
        "return False",
      ],
      code: `def is_additive_number(num):
    n = len(num)
    for i in range(1, n):
        for j in range(i + 1, n):
            a, b = num[:i], num[i:j]
            if (len(a) > 1 and a[0] == '0') or (len(b) > 1 and b[0] == '0'):
                continue
            x, y, k = int(a), int(b), j
            while k < n:
                x, y = y, x + y
                s = str(y)
                if not num.startswith(s, k):
                    break
                k += len(s)
            if k == n:
                return True
    return False`,
      steps: [
        {
          title: "Try a = '1', b = '1'",
          body:
            "Fix the first two numbers by their cut positions `i` and `j`: `i = 1` → `a = '1'`, `j = 2` → `b = '1'`. Neither has a leading zero, so the pair is valid.\n\nAfter the pair is fixed the rest of the sequence is forced - we can simply extend it. We trace `num = '112358'`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "1", "2", "3", "5", "8"],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "y", value: "1" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "First sum: 1 + 1 = 2",
          body:
            "The next number must be `x + y = 1 + 1 = 2`. Convert it back to a string, `s = '2'`, and get ready to match it against the digits starting at `k = 2`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "1", "2", "3", "5", "8"],
              states: { 0: "muted", 1: "muted", 2: "compare" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "'2' matches at index 2 → k = 3",
          body:
            "`num.startswith('2', 2)` is true, so the digits are consumed: `k = 2 + 1 = 3`. The used window grows and the pair becomes `x = 1`, `y = 2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "1", "2", "3", "5", "8"],
              states: { 0: "visited", 1: "visited", 2: "found" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "y", value: "2" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "1 + 2 = 3 → matches '3'",
          body:
            "Slide the pair (`x, y = y, x + y`) and add again: `1 + 2 = 3`. The digit at index 3 is `'3'`, so the match succeeds and `k = 4`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "1", "2", "3", "5", "8"],
              states: { 1: "muted", 2: "muted", 3: "found" },
              window: { from: 1, to: 3 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "num[3] is '3'",
            },
          ],
        },
        {
          title: "2 + 3 = 5 → matches '5'",
          body: "Same move: the pair is now `2, 3`, the sum is `2 + 3 = 5`, and `num[4] = '5'`, so `k = 5`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "1", "2", "3", "5", "8"],
              states: { 2: "muted", 3: "muted", 4: "found" },
              window: { from: 2, to: 4 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "num[4] is '5'",
            },
          ],
        },
        {
          title: "3 + 5 = 8 → matches '8', k = 6",
          body: "`3 + 5 = 8` and the last digit is `'8'`, so `k = 6 = n` and the while loop ends.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "1", "2", "3", "5", "8"],
              states: { 3: "muted", 4: "muted", 5: "found" },
              window: { from: 3, to: 5 },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "5",
              result: "8",
              verdict: "match",
              verdictText: "num[5] is '8'",
            },
          ],
        },
        {
          title: "k == n → return True",
          body:
            "The whole string was consumed by a valid additive sequence: `1 | 1 | 2 | 3 | 5 | 8`.\n\nIf a pair ever fails, the outer loops simply try the next cut - no recursion needed. The cost is the O(n²) pairs times the O(n) extension, so O(n³).",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "1", "2", "3", "5", "8"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "1 | 1 | 2 | 3 | 5 | 8" },
          ],
        },
      ],
    },
    {
      id: "string-addition-pruned",
      name: "String addition + pruning",
      tagline: "Add digit by digit like on paper - no big integers - and skip cuts that cannot leave room for the sum.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "def add(a, b):                     # digit by digit from the right",
        "    carry = 0",
        "    while digits left in a or b, or carry:",
        "        total = next digit of a + next digit of b + carry",
        "        carry, digit = total // 10, total % 10",
        "        prepend digit to result",
        "    return result",
        "for i in 1 .. n//2:",
        "    for j in i+1 .. n-1:",
        "        a, b = num[:i], num[i:j]",
        "        if a or b has a leading zero: continue",
        "        if j + max(i, j-i) > n: continue",
        "        seq, x, y = a + b, a, b",
        "        while len(seq) < n:",
        "            x, y = y, add(x, y)",
        "            seq += y",
        "        if seq == num: return True",
        "return False",
      ],
      code: `def is_additive_number(num):
    n = len(num)

    def add(a, b):
        res, carry, k = '', 0, 0
        while k < len(a) or k < len(b) or carry:
            x = int(a[-1 - k]) if k < len(a) else 0
            y = int(b[-1 - k]) if k < len(b) else 0
            carry, d = divmod(x + y + carry, 10)
            res, k = str(d) + res, k + 1
        return res

    for i in range(1, n // 2 + 1):
        for j in range(i + 1, n):
            a, b = num[:i], num[i:j]
            if (len(a) > 1 and a[0] == '0') or (len(b) > 1 and b[0] == '0'):
                continue
            if j + max(i, j - i) > n:
                continue
            seq, x, y = a + b, a, b
            while len(seq) < n:
                x, y = y, add(x, y)
                seq += y
            if seq == num:
                return True
    return False`,
      steps: [
        {
          title: "i = 1: a = '1'",
          body:
            "The first number can never take more than half the string: the second number needs at least one digit, and the sum is at least as long as the first. With `n = 9`, `n // 2 = 4`, and `i = 1` is tried first → `a = '1'`.\n\nWe trace `num = '199100199'` again - this time watching the string arithmetic.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "i", value: "1" },
                { name: "j", value: "?" },
              ],
            },
          ],
        },
        {
          title: "j = 3: b = '99', no leading zeros",
          body:
            "Cut the second number at `j = 3` → `b = '99'`. Both `a` and `b` are either a single digit or start with a non-zero digit, so the leading-zero check passes.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "'1'" },
                { name: "b", value: "'99'" },
              ],
            },
          ],
        },
        {
          title: "Room check: 3 + max(1, 2) = 5 ≤ 9",
          body:
            "The next number has at least `max(len(a), len(b)) = 2` digits and starts after `j = 3`, so it needs to reach index `3 + 2 = 5`. Since `5 ≤ 9`, this pair can still finish the string.\n\nThis one check skips every pair that could never reach the end.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "room needed", left: "3", op: "+", right: "2", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "5 ≤ 9", value: "keep", state: "found" },
              ],
            },
          ],
        },
        {
          title: "seq = '199'; add 1 + 99",
          body:
            "Start `seq = a + b = '199'` and add digit by digit from the right: `1 + 9 = 10` → write `0`, carry `1`.\n\nThe carry is exactly what `int()` hides from us.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["1", "9", "9"],
              states: { 0: "compare", 2: "compare" },
              window: { from: 2, to: 2 },
            },
            { kind: "calc", left: "1", op: "+", right: "9", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "digit", value: "0" },
                { name: "carry", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "a exhausted: 0 + 9 + 1",
          body:
            "`a` has no more digits, so it contributes 0: `0 + 9 = 9`, then add the carry: `9 + 1 = 10` → digit `0`, carry `1` again.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["1", "9", "9"],
              states: { 2: "compare" },
              window: { from: 2, to: 2 },
            },
            { kind: "calc", left: "0", op: "+", right: "9", result: "9" },
            { kind: "calc", left: "9", op: "+", right: "1", result: "10" },
          ],
        },
        {
          title: "Final carry → '100', seq = '199100'",
          body:
            "The digits are exhausted but the carry is still 1, so one more digit is written: the sum is `'100'`. Now `seq = '199100'`, length 6 < 9, so the loop continues with `x = '99'`, `y = '100'`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0"],
              states: { 3: "found", 4: "found", 5: "found" },
              window: { from: 0, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "'99'" },
                { name: "y", value: "'100'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Next: 99 + 100 = 199",
          body:
            "Add `99 + 100`: `9 + 0 = 9`, `9 + 0 = 9`, `0 + 1 = 1` → `'199'`, no carry left. Appending it gives `seq = '199100199'`, exactly 9 digits.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 6: "found", 7: "found", 8: "found" },
              window: { from: 6, to: 8 },
            },
            { kind: "calc", left: "99", op: "+", right: "100", result: "199" },
          ],
        },
        {
          title: "seq == num → True",
          body:
            "The while loop stops as soon as `seq` has 9 digits, and `seq = '199100199'` equals `num`. Return `True`.\n\nEvery addition costs O(n) and the total generated length per pair is at most O(n), so all pairs together stay O(n³).",
          pseudoLine: 17,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["1", "9", "9", "1", "0", "0", "1", "9", "9"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "1 | 99 | 100 | 199" },
          ],
        },
      ],
    },
  ],
};
