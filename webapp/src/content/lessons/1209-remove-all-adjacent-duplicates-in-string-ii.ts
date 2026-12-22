import type { Lesson } from "../../lib/types";

export const removeAllAdjacentDuplicatesII: Lesson = {
  question: 1209,
  statement:
    "You are given a string `s` and an integer `k`. A k-duplicate removal picks `k` adjacent equal characters and deletes them, joining the two sides together. Repeat until no such group exists, then return the final string.",
  example: {
    input: 's = "deeedbbcccbdaa", k = 3',
    output: '"aa"',
    explanation: 'eee, then ccc, then bbb, then ddd are removed - each cut can make the next block - and only "aa" is left.',
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "rescan-cut",
      name: "Rescan and cut",
      tagline: "Find the first block of k equal neighbours, delete it, restart - until a full scan finds nothing.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "while True:",
        "    found = -1",
        "    for i in 0..len(s)-k:",
        "        if s[i..i+k-1] are all equal:",
        "            found = i",
        "            break",
        "    if found == -1: return s",
        "    s = s[:found] + s[found+k:]",
      ],
      code: `def remove_duplicates(s, k):
    while True:
        found = -1
        for i in range(len(s) - k + 1):
            if all(s[i + j] == s[i] for j in range(k)):
                found = i
                break
        if found == -1:
            return s
        s = s[:found] + s[found + k:]`,
      steps: [
        {
          title: "Cut k equal neighbours, restart",
          body:
            "The literal rule: scan for the first block of `k` equal adjacent characters, delete it, and start over - deletions can create new blocks. Stop when a full scan finds nothing.\n\n`k = 3` and the example string has 14 characters.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "round", value: "1" },
                { name: "found", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Round 1: the first block is eee",
          body:
            "The scan checks `i = 0`: `d e e` - not all equal. At `i = 1` it sees `e e e` - three equal neighbours - so `found = 1` and it breaks immediately.\n\nEverything after index 3 is untouched this round.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 0: "muted", 1: "compare", 2: "compare", 3: "compare" },
              connectors: [{ from: 1, to: 3, label: "eee", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "found", value: "1", state: "found" },
                { name: "block", value: "eee" },
              ],
            },
          ],
        },
        {
          title: "Cut: s = ddbbcccbdaa",
          body:
            "Remove indexes 1-3 with `s[:1] + s[4:]`. The d before and the d after become neighbours - that is exactly how new blocks appear.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s after round 1",
              chars: true,
              values: ["d", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 0: "active", 1: "active" },
              caption: "the two d's are now adjacent",
            },
            { kind: "vars", items: [{ name: "round", value: "2" }] },
          ],
        },
        {
          title: "Round 2: ccc at index 4",
          body:
            "Scan the new string: `d d b b` pass, then at `i = 4` the block `c c c` appears → `found = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 4: "compare", 5: "compare", 6: "compare" },
              connectors: [{ from: 4, to: 6, label: "ccc", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "found", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Cut: s = ddbbbdaa",
          body:
            "Remove indexes 4-6. Now three b's sit together: `d d b b b d a a`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s after round 2",
              chars: true,
              values: ["d", "d", "b", "b", "b", "d", "a", "a"],
              states: { 2: "active", 3: "active", 4: "active" },
              caption: "bbb formed",
            },
            { kind: "vars", items: [{ name: "round", value: "3" }] },
          ],
        },
        {
          title: "Round 3: bbb at index 2",
          body: "The scan finds `b b b` starting at index 2 → `found = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "d", "b", "b", "b", "d", "a", "a"],
              states: { 2: "compare", 3: "compare", 4: "compare" },
              connectors: [{ from: 2, to: 4, label: "bbb", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "found", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Cut: s = dddaa",
          body: "Remove indexes 2-4 → `d d d a a`. The d's join into a block of three.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s after round 3",
              chars: true,
              values: ["d", "d", "d", "a", "a"],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "ddd formed",
            },
            { kind: "vars", items: [{ name: "round", value: "4" }] },
          ],
        },
        {
          title: "Round 4: ddd at index 0",
          body: "Found `d d d` at the very start → `found = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "d", "d", "a", "a"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "ddd", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "found", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Cut: s = aa",
          body: "Remove them → `a a`. No block of 3 remains.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s after round 4",
              chars: true,
              values: ["a", "a"],
            },
            { kind: "vars", items: [{ name: "round", value: "5" }] },
          ],
        },
        {
          title: "Round 5: nothing found → return aa",
          body:
            "The scan over `aa` has no `i` to check (`len(s) - k + 1 = 0`), so `found` stays -1 and the function returns `aa`.\n\nEach round scans the whole string and there can be O(n) rounds - that is the O(n²) cost.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a"] },
            { kind: "answer", label: "return", value: '"aa"', sub: "no block of 3 left" },
          ],
        },
      ],
    },
    {
      id: "stack-check-k",
      name: "Stack, check last k",
      tagline: "Push every character; whenever the top k are all equal, delete them.",
      time: "O(n · k)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for ch in s:",
        "    stack.append(ch)",
        "    if len(stack) >= k and last k are all ch: delete last k",
        "return ''.join(stack)",
      ],
      code: `def remove_duplicates(s, k):
    stack = []
    for ch in s:
        stack.append(ch)
        if len(stack) >= k and all(c == ch for c in stack[-k:]):
            del stack[-k:]
    return "".join(stack)`,
      steps: [
        {
          title: "Push, then check the top k",
          body:
            "A stack keeps the characters that survive so far. After every push, look at the last `k`: if they are all the same, delete them.\n\nDeleting exposes older characters, which is exactly the joining the problem describes.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "Push d, then e",
          body:
            "`d` goes on the empty stack, then `e` on top: `[d, e]`. Length 2 is below `k = 3`, so the check is skipped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d" }, { value: "e", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "len(stack)", value: "2" }, { name: "check?", value: "2 < k", state: "muted" }] },
          ],
        },
        {
          title: "Second e: d e e is not a block",
          body:
            "Push the second `e` → length 3, so the check runs. The last three are `d, e, e` - not all equal - so nothing is deleted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 2: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d" }, { value: "e" }, { value: "e", state: "compare" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "last 3", value: "d e e" }, { name: "all equal?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Third e: last 3 are e e e → delete",
          body:
            "Push the third `e`. Now the last three are `e, e, e` - all equal - so the block is deleted: `del stack[-3:]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 3: "active" },
            },
            {
              kind: "stack",
              label: "stack (before delete)",
              items: [{ value: "d" }, { value: "e", state: "found" }, { value: "e", state: "found" }, { value: "e", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "last 3", value: "e e e" }, { name: "all equal?", value: "yes → delete", state: "found" }] },
          ],
        },
        {
          title: "After the delete: [d]",
          body:
            "The three e's are gone and the stack is `[d]` again. Push the next `d`: `[d, d]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 0: "visited", 4: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "d" }, { value: "d", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "len(stack)", value: "2" }, { name: "check?", value: "2 < k", state: "muted" }] },
          ],
        },
        {
          title: "Push b, b",
          body:
            "Two `b`s arrive → `[d, d, b, b]`. After the first one the last three are `d, d, b`, after the second `d, b, b` - never three equal.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 5: "visited", 6: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d" }, { value: "d" }, { value: "b" }, { value: "b", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "last 3", value: "d b b" }, { name: "all equal?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Push c, c",
          body:
            "Same story: `[d, d, b, b, c, c]` with last three `b, c, c` - no block yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 7: "visited", 8: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d" }, { value: "d" }, { value: "b" }, { value: "b" }, { value: "c" }, { value: "c", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "last 3", value: "b c c" }, { name: "all equal?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Third c: c c c → delete",
          body:
            "Push the third `c`. The last three are `c, c, c` → delete them. The stack drops to `[d, d, b, b]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 9: "active" },
            },
            {
              kind: "stack",
              label: "stack (before delete)",
              items: [
                { value: "d" },
                { value: "d" },
                { value: "b" },
                { value: "b" },
                { value: "c", state: "found" },
                { value: "c", state: "found" },
                { value: "c", state: "found" },
              ],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "last 3", value: "c c c" }, { name: "all equal?", value: "yes → delete", state: "found" }] },
          ],
        },
        {
          title: "Next b: b b b → delete",
          body:
            "After the delete the stack is `[d, d, b, b]`. The next character is `b` → `[d, d, b, b, b]`, last three `b b b` → delete again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 10: "active" },
            },
            {
              kind: "stack",
              label: "stack (before delete)",
              items: [{ value: "d" }, { value: "d" }, { value: "b", state: "found" }, { value: "b", state: "found" }, { value: "b", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "last 3", value: "b b b" }, { name: "all equal?", value: "yes → delete", state: "found" }] },
          ],
        },
        {
          title: "Next d: d d d → delete",
          body:
            "Stack `[d, d]`, push `d` → `[d, d, d]` → delete → empty. Every character has been pushed once and deleted at most once.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 11: "active" },
            },
            {
              kind: "stack",
              label: "stack (before delete)",
              items: [{ value: "d", state: "found" }, { value: "d", state: "found" }, { value: "d", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "last 3", value: "d d d" }, { name: "all equal?", value: "yes → delete", state: "found" }] },
          ],
        },
        {
          title: "Push a, a → return aa",
          body:
            "The last two characters are pushed: `[a, a]`. A full scan of the top k never finds three equal again, so joining the stack gives `aa`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "a" }, { value: "a" }], topLabel: "top" },
            { kind: "answer", label: "return", value: '"aa"', sub: "join of the stack" },
          ],
        },
      ],
    },
    {
      id: "stack-pairs",
      name: "Stack of (char, count)",
      tagline: "Store each run once with its length: a merge is one increment, and reaching k pops the run.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []                  # [char, count] pairs",
        "for ch in s:",
        "    if stack and stack[-1].char == ch:",
        "        stack[-1].count += 1",
        "    else:",
        "        stack.push([ch, 1])",
        "    if stack[-1].count == k:",
        "        stack.pop()",
        "return ''.join(char * count for char, count in stack)",
      ],
      code: `def remove_duplicates(s, k):
    stack = []
    for ch in s:
        if stack and stack[-1][0] == ch:
            stack[-1][1] += 1
        else:
            stack.append([ch, 1])
        if stack and stack[-1][1] == k:
            stack.pop()
    return "".join(ch * count for ch, count in stack)`,
      steps: [
        {
          title: "One entry per run",
          body:
            "Instead of one stack item per character, store one item per **run**: `[char, count]`. A repeated character is a single increment, and a run that reaches `k` is a single pop.\n\n`k = 3` for the example.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "ch = d: empty → push d × 1",
          body:
            "The condition `stack and stack[-1][0] == ch` needs a top element, and the stack is empty - so the else branch runs and pushes `[d, 1]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 0: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "d × 1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "top", value: "empty" }, { name: "ch", value: "d" }] },
          ],
        },
        {
          title: "ch = e: d ≠ e → push e × 1",
          body:
            "The top is `d` and `ch` is `e` - different characters - so a new run starts: push `[e, 1]`. The stack reads `d × 1` below `e × 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 1: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d × 1" }, { value: "e × 1", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "d" },
                { name: "ch", value: "e" },
                { name: "same?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Second e: count 1 + 1 = 2",
          body:
            "Top is `e` and `ch` is `e` → merge: `stack[-1][1] += 1` gives `1 + 1 = 2`.\n\nThe count is not `k`, so nothing pops.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 2: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "d × 1" }, { value: "e × 2", state: "active" }], topLabel: "top" },
            {
              kind: "calc",
              label: "stack[-1][1] += 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 ≠ k 3 · keep the run",
            },
          ],
        },
        {
          title: "Third e: count 2 + 1 = 3 = k",
          body:
            "Another `e` merges: `2 + 1 = 3`, and 3 equals `k`. The check on line 8 fires, so this whole run is popped - one pop removes all three e's.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 3: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "d × 1" }, { value: "e × 3", state: "found" }], topLabel: "top" },
            {
              kind: "calc",
              label: "new count",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 = k → pop",
            },
          ],
        },
        {
          title: "Pop → [d]; next d merges to 2",
          body:
            "After popping `eee` the stack is `[d, 1]`. The next character is `d` again - same as the top - so `1 + 1 = 2` and the entry becomes `[d, 2]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 4: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "d × 2", state: "active" }], topLabel: "top" },
            {
              kind: "calc",
              label: "stack[-1][1] += 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 ≠ k · keep",
            },
          ],
        },
        {
          title: "b, b, c, c → three runs",
          body:
            "The next four characters: `b` is new → `[b, 1]`; `b` merges → `[b, 2]`; `c` is new → `[c, 1]`; `c` merges → `[c, 2]`.\n\nThe stack is now `d × 2, b × 2, c × 2` - one entry per run, not per character.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d × 2" }, { value: "b × 2" }, { value: "c × 2", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "runs", value: "3" }] },
          ],
        },
        {
          title: "Third c: 2 + 1 = 3 → pop ccc",
          body:
            "The next `c` merges: `2 + 1 = 3 = k` → pop. The stack is `d × 2, b × 2`, and the next `b` will meet the freshly exposed `b × 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 9: "active" },
            },
            {
              kind: "stack",
              label: "stack (before pop)",
              items: [{ value: "d × 2" }, { value: "b × 2" }, { value: "c × 3", state: "found" }],
              topLabel: "top",
            },
            { kind: "calc", label: "new count", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "3 = k → pop" },
          ],
        },
        {
          title: "Next b: 2 + 1 = 3 → pop bbb",
          body:
            "The exposed run is `b × 2`; the incoming `b` makes it `2 + 1 = 3` → pop again. Now `d × 2` is on top.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 10: "active" },
            },
            {
              kind: "stack",
              label: "stack (before pop)",
              items: [{ value: "d × 2" }, { value: "b × 3", state: "found" }],
              topLabel: "top",
            },
            { kind: "calc", label: "new count", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "3 = k → pop" },
          ],
        },
        {
          title: "Next d: 2 + 1 = 3 → pop ddd",
          body:
            "Same again: `d × 2` plus the incoming `d` is 3 → pop. The stack is empty - a whole cascade of runs collapsed one after another.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["d", "e", "e", "e", "d", "b", "b", "c", "c", "c", "b", "d", "a", "a"],
              states: { 11: "active" },
            },
            { kind: "stack", label: "stack (before pop)", items: [{ value: "d × 3", state: "found" }], topLabel: "top" },
            { kind: "calc", label: "new count", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "3 = k → pop" },
          ],
        },
        {
          title: "a, a → return aa",
          body:
            "The final two characters merge into `a × 2`. Joining each run (`char * count`) gives `aa`.\n\nEvery character is pushed once and popped at most once - O(n) time.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "a × 2" }], topLabel: "top" },
            { kind: "answer", label: "return", value: '"aa"', sub: "a × 2" },
          ],
        },
      ],
    },
  ],
};
