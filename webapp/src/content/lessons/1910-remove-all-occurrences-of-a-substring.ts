import type { Lesson } from "../../lib/types";

export const removeAllOccurrencesOfASubstring: Lesson = {
  question: 1910,
  statement:
    "Given two strings `s` and `part`, repeatedly find the leftmost occurrence of `part` inside `s` and delete it. Return the string that remains once `part` no longer appears.",
  example: {
    input: 's = "daabcbaabcbc", part = "abc"',
    output: '"dab"',
    explanation: "abc is cut three times: daabcbaabcbc → dabaabcbc → dababc → dab.",
  },
  tags: ["String", "Stack", "Simulation"],
  approaches: [
    {
      id: "rescan-and-cut",
      name: "Rescan and cut",
      tagline: "Find the leftmost occurrence with find, splice it out, and repeat until it is gone.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "while part in s:",
        "    i = s.find(part)            # leftmost occurrence",
        "    s = s[:i] + s[i + len(part):]",
        "return s",
      ],
      code: `def remove_occurrences(s, part):
    while part in s:
        i = s.find(part)
        s = s[:i] + s[i + len(part):]
    return s`,
      steps: [
        {
          title: "Repeat until part is gone",
          body:
            "The rule is literal: find the **leftmost** `abc`, delete those three characters, glue the two sides together, then look again - a cut can create a brand-new occurrence.\n\n`len(s) = 12` and `len(part) = 3`, so at most 4 cuts can happen.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
            },
            {
              kind: "vars",
              items: [
                { name: "part", value: "abc" },
                { name: "len(part)", value: "3" },
                { name: "len(s)", value: "12" },
              ],
            },
          ],
        },
        {
          title: "Leftmost abc is at index 2",
          body:
            "`s.find(part)` scans from the left: index 0 spells `daa`, index 1 spells `aab`, index 2 spells `abc` - first hit.\n\nSo `i = 2`, and the highlighted cells are exactly what will be removed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 2: "compare", 3: "compare", 4: "compare" },
              connectors: [{ from: 2, to: 4, label: "abc", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "i = s.find(part)", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Cut: s = dabaabcbc",
          body:
            "`s[:2] + s[5:]` = `da` + `baabcbc` = `dabaabcbc` - 9 characters left.\n\nThe `b` that followed the cut is now adjacent to the `a` before it, so the next scan may match in a new place.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s after cut 1",
              chars: true,
              values: ["d", "a", "b", "a", "a", "b", "c", "b", "c"],
              states: { 1: "active", 2: "active" },
              caption: "the two sides joined at the cut",
            },
            { kind: "vars", items: [{ name: "len(s)", value: "9" }] },
          ],
        },
        {
          title: "Rescan: abc at index 4",
          body:
            "In `dabaabcbc`: index 0 `dab`, 1 `aba`, 2 `baa`, 3 `aab`, 4 `abc` - the leftmost match moved right.\n\n`i = 4` now.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "b", "a", "a", "b", "c", "b", "c"],
              states: { 4: "compare", 5: "compare", 6: "compare" },
              connectors: [{ from: 4, to: 6, label: "abc", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "i", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Cut: s = dababc",
          body:
            "`s[:4] + s[7:]` = `daba` + `bc` = `dababc` - 6 characters remain.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s after cut 2",
              chars: true,
              values: ["d", "a", "b", "a", "b", "c"],
              states: { 3: "active", 4: "active" },
            },
            { kind: "vars", items: [{ name: "len(s)", value: "6" }] },
          ],
        },
        {
          title: "Rescan: abc at index 3",
          body:
            "In `dababc`: index 0 `dab`, 1 `aba`, 2 `bab`, 3 `abc` → `i = 3`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "b", "a", "b", "c"],
              states: { 3: "compare", 4: "compare", 5: "compare" },
              connectors: [{ from: 3, to: 5, label: "abc", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "i", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Cut: s = dab",
          body:
            "`s[:3] + s[6:]` = `dab` + `\"\"` = `dab` - only 3 characters left.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s after cut 3",
              chars: true,
              values: ["d", "a", "b"],
            },
            { kind: "vars", items: [{ name: "len(s)", value: "3" }] },
          ],
        },
        {
          title: "No abc left → return dab",
          body:
            "`abc` does not occur in `dab`, the while condition fails, and the survivors are returned.\n\nEach cut drops 3 characters (at most n/3 cuts) and each scan plus copy is O(n) - that is the O(n²) worst case.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"dab"', sub: "no occurrence of abc remains" },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack of survivors",
      tagline: "Push every character; whenever the top len(part) characters spell part, pop them.",
      time: "O(n · m)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for ch in s:",
        "    push ch",
        "    if top len(part) chars == part:",
        "        pop them",
        "return join(stack)",
      ],
      code: `def remove_occurrences(s, part):
    stack = []
    for ch in s:
        stack.append(ch)
        if "".join(stack[-len(part):]) == part:
            del stack[-len(part):]
    return "".join(stack)`,
      steps: [
        {
          title: "Stack of survivors",
          body:
            "Read `s` once, pushing every character. After each push, if the **top three** characters spell `abc`, pop them - the stack then exposes what was underneath, exactly like the cut does.\n\nStart empty; `part = abc`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "part", value: "abc" }, { name: "len(part)", value: "3" }] },
          ],
        },
        {
          title: "Push d, a",
          body:
            "`d` then `a` go on top: `[d, a]`. With only 2 characters, the top-3 check just compares the whole stack `da` with `abc` - no match.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d" }, { value: "a", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "top 3", value: "da (short)" }, { name: "== abc?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Push a, b: top aab",
          body:
            "Push the next `a` and `b` → `[d, a, a, b]`. The last three are `a, a, b`, not `abc`, so nothing is popped.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 2: "visited", 3: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d" }, { value: "a", state: "compare" }, { value: "a", state: "compare" }, { value: "b", state: "compare" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "top 3", value: "aab" }, { name: "== abc?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Push c: top is abc → pop",
          body:
            "Pushing `c` makes the top three `a, b, c` - a match - so they are deleted: `[d, a, a, b, c]` → `[d, a]`.\n\nThe stack now ends exactly where the string ended after the first real cut.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 4: "active" },
            },
            {
              kind: "stack",
              label: "stack before pop",
              items: [{ value: "d" }, { value: "a" }, { value: "a", state: "found" }, { value: "b", state: "found" }, { value: "c", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "top 3", value: "abc" }, { name: "== abc?", value: "yes → pop", state: "found" }] },
          ],
        },
        {
          title: "Push b, a: top aba",
          body:
            "`[d, a]` + `b` + `a` = `[d, a, b, a]`; the last three are `a, b, a` ≠ `abc`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 5: "visited", 6: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d" }, { value: "a", state: "compare" }, { value: "b", state: "compare" }, { value: "a", state: "compare" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "top 3", value: "aba" }, { name: "== abc?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Push a, b: top aab",
          body:
            "Next `a`, `b` → `[d, a, b, a, a, b]`; the last three are `a, a, b` ≠ `abc`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 7: "visited", 8: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d" }, { value: "a" }, { value: "b" }, { value: "a", state: "compare" }, { value: "a", state: "compare" }, { value: "b", state: "compare" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "top 3", value: "aab" }, { name: "== abc?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Push c: abc again → pop",
          body:
            "The top three become `a, b, c` → pop → `[d, a, b, a]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 9: "active" },
            },
            {
              kind: "stack",
              label: "stack before pop",
              items: [{ value: "d" }, { value: "a" }, { value: "b" }, { value: "a" }, { value: "a", state: "found" }, { value: "b", state: "found" }, { value: "c", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "top 3", value: "abc" }, { name: "== abc?", value: "yes → pop", state: "found" }] },
          ],
        },
        {
          title: "Push b, c: third pop",
          body:
            "`b` → top `b, a, b` no; `c` → top `a, b, c` yes → pop → `[d, a, b]`.\n\nEach character is pushed once and popped at most once; the comparison costs O(len(part)), so the total is O(n · m).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 10: "visited", 11: "active" },
            },
            {
              kind: "stack",
              label: "stack before pop",
              items: [{ value: "d" }, { value: "a" }, { value: "b" }, { value: "a", state: "found" }, { value: "b", state: "found" }, { value: "c", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "top 3", value: "abc" }, { name: "== abc?", value: "yes → pop", state: "found" }] },
          ],
        },
        {
          title: "Return dab",
          body: "The input is exhausted; join the stack: `dab`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d" }, { value: "a" }, { value: "b" }],
            },
            { kind: "answer", label: "return", value: '"dab"', sub: "every abc was removed as it formed" },
          ],
        },
      ],
    },
    {
      id: "kmp",
      name: "KMP + match stack",
      tagline: "Reuse KMP failure links so each character is matched once, even after deletions.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "prefix = failure table of part",
        "result, matched, j = [], [], -1",
        "for ch in s:",
        "    while j != -1 and part[j+1] != ch: j = prefix[j]",
        "    if part[j+1] == ch: j += 1",
        "    result.append(ch); matched.append(j)",
        "    if j == len(part) - 1:",
        "        drop the last len(part) chars from result and matched",
        "        j = matched[-1] if matched else -1",
        "return join(result)",
      ],
      code: `def remove_occurrences(s, part):
    m = len(part)
    prefix, j = [-1] * m, -1
    for i in range(1, m):
        while j != -1 and part[j + 1] != part[i]:
            j = prefix[j]
        if part[j + 1] == part[i]:
            j += 1
        prefix[i] = j
    result, matched, j = [], [], -1
    for ch in s:
        while j != -1 and part[j + 1] != ch:
            j = prefix[j]
        if part[j + 1] == ch:
            j += 1
        result.append(ch)
        matched.append(j)
        if j == m - 1:
            result, matched = result[:-m], matched[:-m]
            j = matched[-1] if matched else -1
    return "".join(result)`,
      steps: [
        {
          title: "Build the failure table",
          body:
            "KMP needs `prefix[i]`: the length−1 of the longest proper prefix of `part[:i+1]` that is also a suffix.\n\nFor `abc` no proper prefix equals a suffix (`a` ≠ `b`, `a` ≠ `c`) → `[-1, -1, -1]`. A `-1` means \"fall back to the start\".",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            { kind: "array", label: "part", chars: true, values: ["a", "b", "c"] },
            {
              kind: "array",
              label: "prefix",
              values: [-1, -1, -1],
              indexLabels: ["a", "b", "c"],
              caption: "prefix[i] under each character",
            },
          ],
        },
        {
          title: "result, matched, j",
          body:
            "`result` is the stack of surviving characters. `matched` stores, for each of them, how much of `part` was matched at that point (`j`). Start with `j = -1` - nothing matched.\n\nWhen `part` is fully matched we pop its characters and restore `j` from `matched` - that is what makes deletions cheap.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
            },
            { kind: "stack", label: "result", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "j", value: "-1" }] },
          ],
        },
        {
          title: "Feed d: no match, push",
          body:
            "`part[0] = a` ≠ `d`, so `j` stays `-1`. `d` is pushed with `matched = -1` - it ends no prefix of `abc`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 0: "active" },
            },
            { kind: "stack", label: "result", items: [{ value: "d", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "part[j+1]", value: "a ≠ d" }, { name: "j", value: "-1" }] },
          ],
        },
        {
          title: "Feed a: match, j = 0",
          body:
            "`part[0] = a` equals `a` → `j = 0`. Push `a` with `matched = 0`: the result now ends with a 1-character prefix of `abc`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "stack", label: "result", items: [{ value: "d" }, { value: "a", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "j", value: "0", state: "found" }, { name: "next part char", value: "b" }] },
          ],
        },
        {
          title: "Second a: fall back first",
          body:
            "`j = 0` but `part[1] = b` ≠ `a`. Instead of restarting from scratch, follow the failure link: `j = prefix[0] = -1`. Then `part[0] = a` matches again → `j = 0`.\n\nPush `a` with `matched = 0`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 1: "visited", 2: "active" },
            },
            { kind: "stack", label: "result", items: [{ value: "d" }, { value: "a" }, { value: "a", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "b ≠ a → j", value: "prefix[0] = -1", state: "muted" },
                { name: "then a == a → j", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "b then c: full match → pop",
          body:
            "`b` → `j = 1`; `c` → `j = 2 = len(part) - 1`: `abc` is complete on top of `result`.\n\nPop the last 3 characters and their `matched` entries: `result = [d, a]`, `matched = [-1, 0]`. Then `j = matched[-1] = 0` - the `a` left on top is a 1-character prefix of `abc`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 3: "visited", 4: "active" },
            },
            {
              kind: "stack",
              label: "result before pop",
              items: [{ value: "d" }, { value: "a" }, { value: "a", state: "found" }, { value: "b", state: "found" }, { value: "c", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "matched", value: "[-1, 0, 0, 1, 2]" }, { name: "j after pop", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Feed b: j = 1",
          body: "`part[1] = b` matches → `j = 1`; push `b` with `matched = 1`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 5: "active" },
            },
            { kind: "stack", label: "result", items: [{ value: "d" }, { value: "a" }, { value: "b", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "j", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Feed a: fall back again",
          body:
            "`part[2] = c` ≠ `a` → `j = prefix[1] = -1`; then `part[0] = a` matches → `j = 0`. Push `a` with `matched = 0`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 5: "visited", 6: "active" },
            },
            { kind: "stack", label: "result", items: [{ value: "d" }, { value: "a" }, { value: "b" }, { value: "a", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "c ≠ a → j", value: "prefix[1] = -1", state: "muted" },
                { name: "then a == a → j", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "a b c: pop again",
          body:
            "`a` (after a fallback) → `j = 0`; `b` → `j = 1`; `c` → `j = 2`, a full match → pop 3.\n\n`result = [d, a, b, a]` and `j = matched[-1] = 0`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 7: "visited", 8: "visited", 9: "active" },
            },
            {
              kind: "stack",
              label: "result before pop",
              items: [{ value: "d" }, { value: "a" }, { value: "b" }, { value: "a" }, { value: "a", state: "found" }, { value: "b", state: "found" }, { value: "c", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "matched", value: "[-1, 0, 1, 0, 0, 1, 2]" }, { name: "j after pop", value: "0", state: "found" }] },
          ],
        },
        {
          title: "b c: last match",
          body:
            "`b` → `j = 1`; `c` → `j = 2` → pop 3. `result = [d, a, b]`, and `j = matched[-1] = 1` (`ab` is a 2-character prefix).",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "a", "a", "b", "c", "b", "a", "a", "b", "c", "b", "c"],
              states: { 10: "visited", 11: "active" },
            },
            {
              kind: "stack",
              label: "result before pop",
              items: [{ value: "d" }, { value: "a" }, { value: "b" }, { value: "a", state: "found" }, { value: "b", state: "found" }, { value: "c", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "j after pop", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return dab",
          body:
            "Every character is pushed once and popped at most once, and `j` only moves forward or follows a failure link - O(n + m) overall.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            { kind: "stack", label: "result", items: [{ value: "d" }, { value: "a" }, { value: "b" }] },
            { kind: "answer", label: "return", value: '"dab"', sub: "linear time, no repeated rescanning" },
          ],
        },
      ],
    },
  ],
};
