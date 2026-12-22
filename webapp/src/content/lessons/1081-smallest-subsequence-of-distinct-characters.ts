import type { Lesson } from "../../lib/types";

export const smallestSubsequenceOfDistinctCharacters: Lesson = {
  question: 1081,
  statement:
    "Given a string `s`, return the lexicographically smallest subsequence of `s` that contains each distinct character exactly once. A subsequence keeps the original order but may skip characters.",
  example: {
    input: 's = "bcabc"',
    output: '"abc"',
    explanation: 'Every distinct letter (a, b, c) appears exactly once, and "abc" is the smallest such subsequence.',
  },
  tags: ["String", "Stack", "Greedy", "Monotonic Stack"],
  approaches: [
    {
      id: "all-subsequences",
      name: "All subsequences",
      tagline: "Enumerate every subsequence with a bitmask and keep the smallest one containing all letters.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "need = set(s); best = None",
        "for mask in 1 .. 2^n - 1:",
        "    t = characters of s picked by mask",
        "    if set(t) == need:",
        "        if best is None or t < best:",
        "            best = t",
        "return best",
      ],
      code: `def smallest_subsequence(s):
    need = set(s)
    best = None
    for mask in range(1, 1 << len(s)):
        t = "".join(s[i] for i in range(len(s)) if mask >> i & 1)
        if set(t) == need:
            if best is None or t < best:
                best = t
    return best`,
      steps: [
        {
          title: "Try every subsequence",
          body:
            "Each bit of `mask` says whether `s[i]` is kept. That covers all 2^n - 1 non-empty subsequences - the most literal brute force.\n\nA candidate only counts when `set(t) == need`, and among those we keep the smallest.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a", "b", "c"] },
            {
              kind: "hash",
              label: "need",
              entries: [{ key: "a", value: "required" }, { key: "b", value: "required" }, { key: "c", value: "required" }],
            },
            { kind: "vars", items: [{ name: "best", value: "None" }] },
          ],
        },
        {
          title: 'mask 1 → t = "b"',
          body:
            "Only bit 0 is set, so `t = \"b\"`. Its set is `{b}`, but `need` is `{a, b, c}` - two letters are missing, so this mask is rejected.\n\nThe `need` rows show which letters `t` covers.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a", "b", "c"], states: { 0: "active" }, pointers: [{ name: "bit 0", index: 0 }] },
            {
              kind: "hash",
              label: "need vs t",
              entries: [
                { key: "a", value: "missing", state: "muted" },
                { key: "b", value: "in t", state: "found" },
                { key: "c", value: "missing", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "t", value: '"b"' }, { name: "best", value: "None" }] },
          ],
        },
        {
          title: 'mask 7 → t = "bca" is valid',
          body:
            "Bits 0, 1, 2 give `t = \"bca\"` - all three letters are present, so `best = \"bca\"`. This is the first valid candidate.\n\nIt is a full permutation of the distinct letters, length 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a", "b", "c"], states: { 0: "visited", 1: "visited", 2: "active" } },
            {
              kind: "hash",
              label: "need vs t",
              entries: [
                { key: "a", value: "in t", state: "found" },
                { key: "b", value: "in t", state: "found" },
                { key: "c", value: "in t", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "t", value: '"bca"' }, { name: "best", value: '"bca"', state: "found" }] },
          ],
        },
        {
          title: 'mask 28 → t = "abc" · compare',
          body:
            "Bits 2, 3, 4 give `t = \"abc\"` - again all letters. Before replacing `best`, compute the comparison `\"abc\" < \"bca\"`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a", "b", "c"], states: { 2: "visited", 3: "visited", 4: "active" } },
            { kind: "calc", label: "is t smaller?", left: "abc", op: "<", right: "bca", result: "True", verdict: "match", verdictText: "first difference: a < b" },
          ],
        },
        {
          title: 'best becomes "abc"',
          body:
            "True, so `best = \"abc\"`. This is already the smallest possible permutation, so no later candidate can beat it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "best", value: '"abc"', state: "found" }, { name: "previous", value: '"bca"', state: "muted" }] },
            {
              kind: "hash",
              label: "candidates so far",
              entries: [
                { key: "bca", value: "valid" },
                { key: "abc", value: "valid · smallest", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'mask 31 → t = "bcabc" is not smaller',
          body:
            "The whole string is also a valid subsequence. But `\"bcabc\" < \"abc\"` is false - it starts with `b`, not `a` - so `best` stays.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a", "b", "c"], states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare" } },
            { kind: "calc", label: "is t smaller?", left: "bcabc", op: "<", right: "abc", result: "False" },
          ],
        },
        {
          title: "Return the best",
          body:
            "After all 31 masks, `best` is `\"abc\"`.\n\nThe check is correct but wasteful: 2^n masks each scan n characters.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: '"abc"', sub: "the smallest subsequence with every distinct letter" }],
        },
      ],
    },
    {
      id: "greedy-pick",
      name: "Greedy pick",
      tagline: "Pick the smallest letter that still leaves every missing letter reachable - one position at a time.",
      time: "O(k · n)",
      space: "O(k)",
      pseudocode: [
        "last = {c: last index of c}",
        "used = set(); result = []; start = 0",
        "while len(result) < number of distinct letters:",
        "    end = min(last[c] for c not in used)",
        "    best = None",
        "    for i in start .. end:",
        "        if s[i] not in used and s[i] < s[best]:",
        "            best = i",
        "    result.append(s[best])",
        "    used.add(s[best])",
        "    start = best + 1",
        "return \"\".join(result)",
      ],
      code: `def smallest_subsequence(s):
    last = {c: i for i, c in enumerate(s)}
    used, result, start = set(), [], 0
    while len(result) < len(last):
        end = min(last[c] for c in last if c not in used)
        best = None
        for i in range(start, end + 1):
            if s[i] not in used and (best is None or s[i] < s[best]):
                best = i
        result.append(s[best])
        used.add(s[best])
        start = best + 1
    return "".join(result)`,
      steps: [
        {
          title: "Last occurrence sets a deadline",
          body:
            "Grow the answer left to right. Before each pick, every missing letter must still be able to appear afterwards - so the pick cannot go past the **earliest last occurrence** among the missing letters.\n\n`last` records where each letter appears for the last time.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a", "b", "c"] },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "b", value: "3" },
                { key: "c", value: "4" },
                { key: "a", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "start", value: "0" }, { name: "used", value: "∅" }] },
          ],
        },
        {
          title: "Round 1: end = min(3, 4, 2) = 2",
          body:
            "No letter is used yet, so `end` is the minimum of all last indexes. `a` last appears at 2 - if the first pick were after index 2, `a` could never be included.\n\nSo the first pick must come from `s[0..2]` (the highlighted window).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a", "b", "c"], window: { from: 0, to: 2 } },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "b", value: "3" },
                { key: "c", value: "4" },
                { key: "a", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "end", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Scan b, c, a: a is smallest",
          body:
            "Inside the window, ignore letters already used (none yet) and keep the smallest: `b` → `c` → `a`. The winner is `a` at index 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
              states: { 0: "compare", 1: "compare", 2: "active" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "start", index: 0 }, { name: "end", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "active" }, { name: "s[best]", value: "a" }] },
          ],
        },
        {
          title: 'Pick a → result "a"',
          body:
            "Append `a`, mark it used, and move `start` to 3. Everything before index 2 is discarded - `a` is smaller than all of it.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a", "b", "c"], states: { 2: "found" }, pointers: [{ name: "start", index: 3, tone: "mint" }] },
            { kind: "hash", label: "used", entries: [{ key: "a", value: "picked", state: "new" }] },
            { kind: "vars", items: [{ name: "result", value: '"a"', state: "found" }] },
          ],
        },
        {
          title: "Round 2: end = min(3, 4) = 3",
          body:
            "Remaining letters are `b` and `c`, with last occurrences 3 and 4. The deadline is 3, so the window is `s[3..3]` - a single candidate, `b`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a", "b", "c"], states: { 2: "found" }, window: { from: 3, to: 3 }, pointers: [{ name: "start", index: 3 }, { name: "end", index: 3, tone: "mint" }] },
            { kind: "vars", items: [{ name: "end", value: "3", state: "active" }] },
          ],
        },
        {
          title: 'Pick b → result "ab"',
          body:
            "The only unused letter in the window is `b`, so it is appended. `start` becomes 4.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a", "b", "c"], states: { 2: "found", 3: "found" }, pointers: [{ name: "start", index: 4, tone: "mint" }] },
            { kind: "hash", label: "used", entries: [{ key: "a", value: "picked" }, { key: "b", value: "picked", state: "new" }] },
            { kind: "vars", items: [{ name: "result", value: '"ab"', state: "found" }] },
          ],
        },
        {
          title: 'Round 3: pick c → "abc"',
          body:
            "Only `c` is missing, its last occurrence is 4, and `s[4] = c`. Append it - `result` has all three letters, so the while loop ends.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "c", "a", "b", "c"], states: { 2: "found", 3: "found", 4: "found" } },
            { kind: "vars", items: [{ name: "result", value: '"abc"', state: "found" }, { name: "used", value: "{a, b, c}" }] },
          ],
        },
        {
          title: "Return abc",
          body:
            "Each round scans at most n characters and there are k rounds (k = distinct letters): O(k · n) time.\n\nThe stack approach does the same job in one pass.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: '"abc"', sub: "O(k · n) time · O(k) space" }],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "Push each new letter, first popping bigger letters that still appear later - one pass, O(n).",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "last = {c: last index of c}",
        "stack = []; in_stack = set()",
        "for i, c in enumerate(s):",
        "    if c in in_stack: continue",
        "    while stack and stack[-1] > c and last[stack[-1]] > i:",
        "        in_stack.remove(stack.pop())",
        "    stack.append(c)",
        "    in_stack.add(c)",
        "return \"\".join(stack)",
      ],
      code: `def smallest_subsequence(s):
    last = {c: i for i, c in enumerate(s)}
    stack, in_stack = [], set()
    for i, c in enumerate(s):
        if c in in_stack:
            continue
        while stack and stack[-1] > c and last[stack[-1]] > i:
            in_stack.remove(stack.pop())
        stack.append(c)
        in_stack.add(c)
    return "".join(stack)`,
      steps: [
        {
          title: "The stack holds the answer being built",
          body:
            "Every distinct letter must appear once, and we want the smallest order. Process `s` left to right and keep the answer in a stack.\n\nWhen a new letter `c` arrives, a larger letter on top of the stack is a bad prefix - but pop it only if it appears again later. Otherwise we would lose it forever. `last` tells us where each letter was seen last.\n\nThis trace uses the second official example, `cbacdcbc`, because its repeated letters exercise every branch.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "b", "a", "c", "d", "c", "b", "c"] },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "c", value: "7" },
                { key: "b", value: "6" },
                { key: "a", value: "2" },
                { key: "d", value: "4" },
              ],
            },
          ],
        },
        {
          title: "i = 0: push c",
          body: "The stack is empty, so the while loop never runs. Push `c`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "b", "a", "c", "d", "c", "b", "c"], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "stack", label: "stack", items: [{ value: "c" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 1, c = b: can c be popped?",
          body:
            "Top of the stack is `c`. Two conditions must both hold: `c > b` (true) and `last[c] > i` - does `c` appear again later? Compute the last-index check before deciding.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "b", "a", "c", "d", "c", "b", "c"], states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "stack", label: "stack", items: [{ value: "c", state: "compare" }], topLabel: "top - about to pop?" },
            { kind: "hash", label: "last", entries: [{ key: "c", value: "7", state: "found" }, { key: "b", value: "6" }, { key: "a", value: "2" }, { key: "d", value: "4" }] },
            { kind: "calc", label: "does c come back?", left: "last[c] = 7", op: ">", right: "i = 1", result: "True", verdict: "match", verdictText: "c appears again - safe to pop" },
          ],
        },
        {
          title: "Pop c, push b",
          body:
            "Both conditions hold, so pop `c` and remove it from `in_stack`. The stack is now empty, the while loop stops, and `b` is pushed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "b", "a", "c", "d", "c", "b", "c"], states: { 0: "out", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "stack", label: "stack", items: [{ value: "b", state: "active" }], topLabel: "top" },
            { kind: "hash", label: "in_stack", entries: [{ key: "b", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "i = 2, c = a: can b be popped?",
          body:
            "Top is `b`. `b > a` is true, and `last[b] = 6` - b appears again at index 6, well after 2. So it is safe to drop this `b` for now.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "b", "a", "c", "d", "c", "b", "c"], states: { 1: "visited", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "stack", label: "stack", items: [{ value: "b", state: "compare" }], topLabel: "top - about to pop?" },
            { kind: "hash", label: "last", entries: [{ key: "c", value: "7" }, { key: "b", value: "6", state: "found" }, { key: "a", value: "2" }, { key: "d", value: "4" }] },
            { kind: "calc", label: "does b come back?", left: "last[b] = 6", op: ">", right: "i = 2", result: "True", verdict: "match", verdictText: "b appears again - safe to pop" },
          ],
        },
        {
          title: "Pop b, push a",
          body:
            "The stack empties again and `a` is pushed. `a` is the smallest letter, so nothing will ever pop it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "b", "a", "c", "d", "c", "b", "c"], states: { 0: "out", 1: "out", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "stack", label: "stack", items: [{ value: "a", state: "active" }], topLabel: "top" },
            { kind: "hash", label: "in_stack", entries: [{ key: "a", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "i = 3 and 4: push c, then d",
          body:
            "At i = 3, `a > c` is false - no pop, push `c`. At i = 4, `c > d` is false - push `d`.\n\nThe stack is `a, c, d`: an increasing run, so each new letter is bigger than the top.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "b", "a", "c", "d", "c", "b", "c"], states: { 3: "visited", 4: "active" }, pointers: [{ name: "i", index: 4 }] },
            { kind: "stack", label: "stack", items: [{ value: "a" }, { value: "c" }, { value: "d", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 5: c is already in the stack",
          body:
            "`in_stack` contains `c`, so `continue` - adding it again would duplicate a letter. Nothing changes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "b", "a", "c", "d", "c", "b", "c"], states: { 5: "active" }, pointers: [{ name: "i", index: 5 }] },
            { kind: "stack", label: "stack", items: [{ value: "a" }, { value: "c", state: "found" }, { value: "d" }], topLabel: "top" },
            { kind: "hash", label: "in_stack", entries: [{ key: "a", value: "✓" }, { key: "c", value: "✓", state: "found" }, { key: "d", value: "✓" }] },
          ],
        },
        {
          title: "i = 6, c = b: d cannot be popped",
          body:
            "`d > b` is true, but does `d` appear again? `last[d] = 4`, and 4 > 6 is false - every `d` is behind us. Popping it would lose `d` forever.\n\nCompute first: last[d] = 4 > 6 → False.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "b", "a", "c", "d", "c", "b", "c"], states: { 6: "active" }, pointers: [{ name: "i", index: 6 }] },
            { kind: "stack", label: "stack", items: [{ value: "a" }, { value: "c" }, { value: "d", state: "compare" }], topLabel: "top - about to pop?" },
            { kind: "hash", label: "last", entries: [{ key: "c", value: "7" }, { key: "b", value: "6" }, { key: "a", value: "2" }, { key: "d", value: "4", state: "found" }] },
            { kind: "calc", label: "does d come back?", left: "last[d] = 4", op: ">", right: "i = 6", result: "False", verdict: "too-small", verdictText: "d never comes back - it must stay" },
          ],
        },
        {
          title: "Stop popping, push b",
          body:
            "The while loop stops at `d`, so `b` is pushed: stack `a, c, d, b`.\n\nThe stack need not be sorted: a letter is only popped when it can be re-added later, so anything left in place is forced to stay.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "b", "a", "c", "d", "c", "b", "c"], states: { 6: "active" }, pointers: [{ name: "i", index: 6 }] },
            { kind: "stack", label: "stack", items: [{ value: "a" }, { value: "c" }, { value: "d" }, { value: "b", state: "active" }], topLabel: "top" },
            { kind: "hash", label: "in_stack", entries: [{ key: "a", value: "✓" }, { key: "c", value: "✓" }, { key: "d", value: "✓" }, { key: "b", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "i = 7: c again → skip",
          body: "`c` is in the stack already, so `continue`. The loop ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["c", "b", "a", "c", "d", "c", "b", "c"], states: { 7: "active" }, pointers: [{ name: "i", index: 7 }] },
            { kind: "stack", label: "stack", items: [{ value: "a" }, { value: "c" }, { value: "d" }, { value: "b" }], topLabel: "top" },
          ],
        },
        {
          title: "Join the stack: acdb",
          body:
            "`\"\".join(stack)` = `acdb`. Every letter appears once, and no top letter was kept when a smaller one that appears again could replace it.\n\nEach character is pushed once and popped at most once: O(n) time.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "final stack", items: [{ value: "a" }, { value: "c" }, { value: "d" }, { value: "b" }], topLabel: "top" },
            { kind: "answer", label: "return", value: '"acdb"', sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
