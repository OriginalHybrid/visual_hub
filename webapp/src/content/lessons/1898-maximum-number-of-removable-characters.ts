import type { Lesson } from "../../lib/types";

const s = ["a", "b", "c", "a", "c", "b"];
const p = ["a", "b"];

export const maximumNumberOfRemovableCharacters: Lesson = {
  question: 1898,
  statement:
    "You are given strings `s` and `p` (where `p` is a subsequence of `s`) and a distinct integer array `removable`. After deleting the characters at the first `k` indices of `removable`, `p` must still be a subsequence of `s`. Return the maximum `k` for which that is true.",
  example: {
    input: 's = "abcacb", p = "ab", removable = [3,1,0]',
    output: "2",
    explanation: 'Removing indices 3 and 1 leaves "accb", which still contains "ab"; also removing index 0 leaves "ccb", which does not.',
  },
  tags: ["String", "Binary Search", "Two Pointers"],
  approaches: [
    {
      id: "try-every-k",
      name: "Try every k",
      tagline: "Remove the first k indices, check the subsequence, stop at the first failure.",
      time: "O(r·(n + r))",
      space: "O(r)",
      pseudocode: [
        "best = 0",
        "for k from 0 to len(removable):",
        "    removed = set of the first k indices",
        "    j = 0",
        "    scan i over s:",
        "        skip i if removed, or if s[i] != p[j]",
        "        otherwise j += 1; stop once j == len(p)",
        "    if p was not matched: break",
        "    best = k",
        "return best",
      ],
      code: `def maximum_removals(s, p, removable):
    best = 0
    for k in range(len(removable) + 1):
        removed = set(removable[:k])
        j = 0
        for i in range(len(s)):
            if i in removed or s[i] != p[j]:
                continue
            j += 1
            if j == len(p):
                break
        if j < len(p):
            break
        best = k
    return best`,
      steps: [
        {
          title: "k = 0: nothing removed",
          body:
            "Start with `k = 0`: no index is deleted, so the check is just \"is `p` a subsequence of `s`?\".\n\nWalk `i` over `s` with a pointer `j` into `p`: `s[0] = a` matches `p[0]`, `s[1] = b` matches `p[1]`, and `j` reaches `len(p) = 2`. Pass - `best` becomes 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "s", values: s, chars: true, states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "muted", 5: "muted" } },
            { kind: "array", label: "p", values: p, chars: true, states: { 0: "found", 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "j", value: "2 = len(p)" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "k = 1: index 3 disappears",
          body:
            "Now `removed = {3}`. The scan stops as soon as `p` is complete: `a` at 0, `b` at 1 - index 3 is never even visited.\n\nThe first removal did not hurt, so `best = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", values: s, chars: true, states: { 0: "found", 1: "found", 3: "out", 2: "muted", 4: "muted", 5: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "removed", value: "{3}" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "k = 2: removed = {3, 1}",
          body:
            "Two indices are marked now. The set is rebuilt from scratch on every `k` - `set(removable[:k])` - even though it only grew by one element.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", values: s, chars: true, states: { 1: "out", 3: "out", 0: "muted", 2: "muted", 4: "muted", 5: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "removed", value: "{3, 1}" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "k = 2: b moved to 5",
          body:
            "The scan runs: `a` at 0 (j = 1), skip 1, `c` at 2 misses, skip 3, `c` at 4 misses, `b` at 5 (j = 2).\n\nTwo matches, but six positions were examined - the `b` we need moved all the way to the end. Still a pass, so `best = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: s,
              chars: true,
              states: { 0: "found", 1: "out", 2: "muted", 3: "out", 4: "muted", 5: "found" },
            },
            { kind: "array", label: "p", values: p, chars: true, states: { 0: "found", 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "5" },
                { name: "j", value: "2 = len(p)" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "k = 3: removed = {3, 1, 0}",
          body:
            "The last `a` of `s` (index 0) is gone. Scanning: skip 0, skip 1, `c` at 2 misses `a`, skip 3, `c` at 4 misses, `b` at 5 misses.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: s,
              chars: true,
              states: { 0: "out", 1: "out", 2: "muted", 3: "out", 4: "muted", 5: "muted" },
            },
            { kind: "array", label: "p", values: p, chars: true, states: { 0: "active", 1: "muted" } },
          ],
        },
        {
          title: "j = 0 < 2 → break",
          body:
            "No character of `p` was matched, so `j < len(p)` and the loop breaks immediately.\n\nWhy is skipping the rest safe? Removing **more** characters can never create a new subsequence - so once `k` fails, every larger `k` fails too.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "k",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
              caption: "pass, pass, pass, fail",
            },
            {
              kind: "calc",
              left: "j",
              op: "=",
              right: "0",
              result: "< 2",
              verdictText: "not matched → break",
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The last `k` that passed was 2, so return 2.\n\nWorst case this checks all `r + 1` values of `k`, each with a full scan - that is what the next approach fixes.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "k = 2 was the last success" }],
        },
      ],
    },
    {
      id: "binary-search-set",
      name: "Binary search + set",
      tagline: "The pass/fail pattern is monotone, so probe it in the middle instead of walking it.",
      time: "O((n + r)·log r)",
      space: "O(r)",
      pseudocode: [
        "survives(k): remove the first k indices, scan s for p",
        "left, right = 0, len(removable)",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    if survives(mid):",
        "        left = mid + 1        # works, try bigger",
        "    else:",
        "        right = mid - 1      # too many, try smaller",
        "return right                 # largest k that worked",
      ],
      code: `def maximum_removals(s, p, removable):
    def survives(k):
        removed = set(removable[:k])
        j = 0
        for i in range(len(s)):
            if i in removed or s[i] != p[j]:
                continue
            j += 1
            if j == len(p):
                return True
        return False
    left, right = 0, len(removable)
    while left <= right:
        mid = (left + right) // 2
        if survives(mid):
            left = mid + 1
        else:
            right = mid - 1
    return right`,
      steps: [
        {
          title: "The answer is monotone",
          body:
            "If `p` survives `k` removals it also survives any smaller number: fewer characters deleted means more of `s` stays. So the results look like `True, True, …, True, False, …`.\n\nWith `r = 3` the search range is `[0, 3]` - the pattern can be probed in the middle instead of scanned left to right.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "k",
              values: [0, 1, 2, 3],
              window: { from: 0, to: 3 },
              caption: "the unknown true/false pattern lives in here",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "mid = 1: build the set",
          body:
            "`mid = (0 + 3) // 2 = 1`, so `removed = set(removable[:1]) = {3}` - one index is marked before any scanning starts.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", values: s, chars: true, states: { 3: "out", 0: "muted", 1: "muted", 2: "muted", 4: "muted", 5: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "3" },
                { name: "mid", value: "1", state: "active" },
                { name: "removed", value: "{3}" },
              ],
            },
          ],
        },
        {
          title: "survives(1): a then b → True",
          body:
            "The scan finds `a` at 0 and `b` at 1, so `j` reaches 2 and `survives(1)` returns True.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "s", values: s, chars: true, states: { 0: "found", 1: "found", 3: "out", 2: "muted", 4: "muted", 5: "muted" } },
            { kind: "array", label: "p", values: p, chars: true, states: { 0: "found", 1: "found" } },
            { kind: "calc", left: "survives(1)", op: "=", right: "True", result: "True", verdict: "match", verdictText: "k = 1 works" },
          ],
        },
        {
          title: "True → left = 2",
          body:
            "`k = 1` works, and everything left of it would work too - so the answer must be at least 1. Move `left` up: the range shrinks to `[2, 3]`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "k",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found" },
              window: { from: 2, to: 3 },
              caption: "0 and 1 are known to pass",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2", state: "new" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "mid = 2: removed = {3, 1}",
          body:
            "`mid = (2 + 3) // 2 = 2`, so two indices are marked. This check is the expensive one: the set has to be rebuilt from `removable[:2]`.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", values: s, chars: true, states: { 1: "out", 3: "out", 0: "muted", 2: "muted", 4: "muted", 5: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "3" },
                { name: "mid", value: "2", state: "active" },
                { name: "removed", value: "{3, 1}" },
              ],
            },
          ],
        },
        {
          title: "survives(2): b at 5 → True",
          body:
            "The scan: `a` at 0, skip 1, `c` at 2 misses, skip 3, `c` at 4 misses, `b` at 5. `j = 2`, so `survives(2)` is True again.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: s,
              chars: true,
              states: { 0: "found", 1: "out", 2: "muted", 3: "out", 4: "muted", 5: "found" },
            },
            { kind: "array", label: "p", values: p, chars: true, states: { 0: "found", 1: "found" } },
            { kind: "calc", left: "survives(2)", op: "=", right: "True", result: "True", verdict: "match", verdictText: "k = 2 works" },
          ],
        },
        {
          title: "True → left = 3",
          body:
            "`k = 2` works, so `left = 3` and the range collapses to the single value `[3, 3]`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "k",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 3, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3", state: "new" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "mid = 3 fails → right = 2",
          body:
            "All three indices are removed now. Scanning: skip 0, skip 1, `c` at 2 misses `a`, skip 3, `c` at 4 misses, `b` at 5 misses - `j` stays 0.\n\n`survives(3)` is False, so `right = mid - 1 = 2`.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              values: s,
              chars: true,
              states: { 0: "out", 1: "out", 2: "muted", 3: "out", 4: "muted", 5: "muted" },
            },
            { kind: "array", label: "p", values: p, chars: true, states: { 0: "active", 1: "muted" } },
            { kind: "calc", left: "survives(3)", op: "=", right: "False", result: "False", verdictText: "k = 3 fails" },
          ],
        },
        {
          title: "Return right = 2",
          body:
            "Now `left = 3 > right = 2`, so the loop ends and `right` - the largest `k` that passed - is returned: 2.\n\nThree probes instead of four checks - and with a long `removable` the saving grows to `log r`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "largest k that survives" },
          ],
        },
      ],
    },
    {
      id: "binary-search-when",
      name: "Binary search + removal order",
      tagline: "Store the step at which each index vanishes once, then every check is a single scan.",
      time: "O(n·log r)",
      space: "O(n)",
      pseudocode: [
        "when[i] = the step at which index i is removed (inf if never)",
        "survives(k): scan s, skip i when when[i] <= k",
        "left, right = 0, len(removable)",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    if survives(mid):",
        "        left = mid + 1",
        "    else:",
        "        right = mid - 1",
        "return right",
      ],
      code: `def maximum_removals(s, p, removable):
    when = [float("inf")] * len(s)
    for step, i in enumerate(removable, 1):
        when[i] = step
    def survives(k):
        j = 0
        for i in range(len(s)):
            if when[i] <= k or s[i] != p[j]:
                continue
            j += 1
            if j == len(p):
                return True
        return False
    left, right = 0, len(removable)
    while left <= right:
        mid = (left + right) // 2
        if survives(mid):
            left = mid + 1
        else:
            right = mid - 1
    return right`,
      steps: [
        {
          title: "When does each index vanish?",
          body:
            "`removable` is processed in order, so `removable[0] = 3` disappears at step 1, `removable[1] = 1` at step 2, and `removable[2] = 0` at step 3. Every other index never goes away.\n\n`when = [3, 2, ∞, 1, ∞, ∞]` answers \"is index i removed for this k?\" with one comparison: `when[i] <= k`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s · when",
              values: s,
              chars: true,
              indexLabels: [3, 2, "∞", 1, "∞", "∞"],
              caption: "the number under each character is the k at which it is removed",
            },
            {
              kind: "hash",
              label: "removable",
              entries: [
                { key: "removable[0] = 3", value: "removed at step 1", state: "active" },
                { key: "removable[1] = 1", value: "removed at step 2" },
                { key: "removable[2] = 0", value: "removed at step 3" },
              ],
            },
          ],
        },
        {
          title: "mid = 1: skip when[i] <= 1",
          body:
            "Binary search starts again with `mid = 1`. Only index 3 has `when[3] = 1 <= 1`, so exactly one character is skipped - no set is built.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", values: s, chars: true, states: { 3: "out", 0: "muted", 1: "muted", 2: "muted", 4: "muted", 5: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "3" },
                { name: "mid", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Scan: a at 0, b at 1 → True",
          body:
            "One pass over `s`: `a` matches `p[0]`, `b` matches `p[1]`, done. `survives(1) = True`, so `left` moves to 2.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            { kind: "array", label: "s", values: s, chars: true, states: { 0: "found", 1: "found", 3: "out", 2: "muted", 4: "muted", 5: "muted" } },
            { kind: "array", label: "p", values: p, chars: true, states: { 0: "found", 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "j", value: "2 = len(p)" },
                { name: "left", value: "2", state: "new" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "mid = 2: skip when[i] <= 2",
          body:
            "`mid = 2`: index 3 (step 1) and index 1 (step 2) are skipped. Index 0 survives until step 3, so it is still available.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", values: s, chars: true, states: { 1: "out", 3: "out", 0: "muted", 2: "muted", 4: "muted", 5: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "3" },
                { name: "mid", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Scan: b at 5 → True",
          body:
            "`a` at 0, skips at 1 and 3, misses at 2 and 4, `b` at 5. `j = 2`, so `survives(2) = True` and `left` becomes 3.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: s,
              chars: true,
              states: { 0: "found", 1: "out", 2: "muted", 3: "out", 4: "muted", 5: "found" },
            },
            { kind: "array", label: "p", values: p, chars: true, states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "left", value: "3", state: "new" }, { name: "right", value: "3" }] },
          ],
        },
        {
          title: "mid = 3 fails → right = 2",
          body:
            "`mid = 3` skips all three removable indices. The scan finds no `a` at all, so `j` never moves and `survives(3) = False`.\n\nThat sends `right` down to `mid − 1 = 2`.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "s",
              values: s,
              chars: true,
              states: { 0: "out", 1: "out", 2: "muted", 3: "out", 4: "muted", 5: "muted" },
            },
            { kind: "array", label: "p", values: p, chars: true, states: { 0: "active", 1: "muted" } },
            { kind: "calc", left: "survives(3)", op: "=", right: "False", result: "False", verdictText: "no a left → k = 3 fails" },
          ],
        },
        {
          title: "Return right = 2",
          body:
            "`right` drops to 2, `left = 3` overtakes it, and the loop ends. The answer is `right = 2`.\n\nEach check is now one clean scan of `s` - the removal set is never rebuilt, it was encoded once in `when`.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log r) · O(n) memory for when" },
          ],
        },
      ],
    },
  ],
};
