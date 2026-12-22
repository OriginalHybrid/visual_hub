import type { Lesson } from "../../lib/types";

export const stringTransformsIntoAnotherString: Lesson = {
  question: 1153,
  statement:
    "Given two strings `str1` and `str2` of lowercase letters, decide whether `str1` can be turned into `str2` by repeatedly replacing **every** occurrence of one letter with another letter. Return `true` if it can be done.",
  example: {
    input: 'str1 = "aabcc", str2 = "ccdee"',
    output: "true",
    explanation: 'c → e, b → d, a → c: "aabcc" → "aabee" → "aadee" → "ccdee".',
  },
  tags: ["String", "Hash Table", "Graph", "Premium"],
  approaches: [
    {
      id: "bfs-simulation",
      name: "BFS over strings",
      tagline: "Try every possible replacement, level by level, until str2 appears.",
      time: "O(26^n · n)",
      space: "O(26^n)",
      pseudocode: [
        "if str1 == str2: return True",
        "seen, queue = {str1}, [str1]",
        "while queue:",
        "    s = pop front",
        "    for a in set(s), b in 26 letters:",
        "        nxt = s.replace(a, b)",
        "        if nxt == str2: return True",
        "        if nxt is new: seen.add, enqueue",
        "return False",
      ],
      code: `from collections import deque
def can_convert(str1, str2):
    if str1 == str2:
        return True
    letters = "abcdefghijklmnopqrstuvwxyz"
    seen = {str1}
    queue = deque([str1])
    while queue:
        s = queue.popleft()
        for a in set(s):
            for b in letters:
                if a == b:
                    continue
                nxt = s.replace(a, b)
                if nxt == str2:
                    return True
                if nxt not in seen:
                    seen.add(nxt)
                    queue.append(nxt)
    return False`,
      steps: [
        {
          title: "Not already equal",
          body:
            "The first check asks whether zero replacements are enough: is `str1` already `str2`?\n\nHere aabcc is not ccdee, so the search begins.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "str1", chars: true, values: ["a", "a", "b", "c", "c"] },
            { kind: "array", label: "str2", chars: true, values: ["c", "c", "d", "e", "e"] },
          ],
        },
        {
          title: "Queue the start string",
          body:
            "BFS keeps a queue of strings to expand and a `seen` set so no string is expanded twice. Start with `str1` in both.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[aabcc]" },
                { name: "seen", value: "{aabcc}" },
              ],
            },
          ],
        },
        {
          title: "First expansion: 3 letters × 25",
          body:
            "Pop aabcc. It has 3 distinct letters, and each one can become any of the other 25 letters: `3 × 25 = 75` neighbours.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s = aabcc",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 0: "active", 2: "compare", 3: "compare" },
              caption: "the distinct letters: a, b, c",
            },
            { kind: "calc", label: "neighbours", left: "3", op: "×", right: "25", result: "75" },
          ],
        },
        {
          title: "One neighbour: c → e",
          body:
            "Take the replacement c → e. Every c becomes e: aabcc turns into aabee.\n\nCompare with the target: aabee is not ccdee, so it is marked seen and enqueued for later.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "before",
              chars: true,
              values: ["a", "a", "b", "c", "c"],
              states: { 3: "active", 4: "active" },
              caption: "replace every c",
            },
            {
              kind: "array",
              label: "after",
              chars: true,
              values: ["a", "a", "b", "e", "e"],
              states: { 3: "found", 4: "found" },
              caption: "nxt = aabee ≠ ccdee",
            },
          ],
        },
        {
          title: "A tempting neighbour: a → c",
          body:
            "Another neighbour replaces a with c, giving ccbcc. Positions 0-1 are new c's, but positions 3-4 were already c and still need to become e.\n\nThe two kinds of c are now indistinguishable - a whole branch of the search is wasted. That is exactly why blind BFS explodes.",
          pseudoLine: 6,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Merging is forever",
            text: "A replacement can merge two letter classes but never split them again, so many of the 75 neighbours are dead ends.",
          },
          visual: [
            {
              kind: "array",
              label: "ccbcc",
              chars: true,
              values: ["c", "c", "b", "c", "c"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "active", 4: "active" },
              caption: "new c's (0-1) vs old c's that must become e (3-4)",
            },
          ],
        },
        {
          title: "BFS finds the target at depth 3",
          body:
            "Levels are expanded one by one, so the first time ccdee appears it is via a shortest path. One such path uses three replacements, each on a letter class that no longer needs to change again:\n\nc → e, then b → d, then a → c.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "after c → e",
              chars: true,
              values: ["a", "a", "b", "e", "e"],
              caption: "aabee",
            },
            {
              kind: "array",
              label: "after b → d",
              chars: true,
              values: ["a", "a", "d", "e", "e"],
              caption: "aadee",
            },
            {
              kind: "array",
              label: "after a → c",
              chars: true,
              values: ["c", "c", "d", "e", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "ccdee = target",
            },
          ],
        },
        {
          title: "Answer true - but it does not scale",
          body:
            "The queue reached the target, so the function returns true at the equality check. If the queue had emptied first, line 20 would return false.\n\nWith up to 26^n reachable strings and up to 26·n neighbours each, this only works for very short inputs - so we should reason about the letters instead of searching.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: '"aabcc" can become "ccdee"' },
          ],
        },
      ],
    },
    {
      id: "mapping-spare",
      name: "Mapping + spare letter",
      tagline: "Each source letter must always become the same target - and a cycle can only rotate if some letter is free.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if str1 == str2: return True",
        "mapping = {}",
        "for a, b in zip(str1, str2):",
        "    if existing mapping[a] != b: return False",
        "return len(set(str2)) < 26",
      ],
      code: `def can_convert(str1, str2):
    if str1 == str2:
        return True
    mapping = {}
    for a, b in zip(str1, str2):
        if mapping.setdefault(a, b) != b:
            return False
    return len(set(str2)) < 26`,
      steps: [
        {
          title: "Same string? No → build a mapping",
          body:
            "We need to know which letter each source letter must become. Read the two strings position by position: a→c, a→c, b→d, c→e, c→e.\n\n`mapping[a] = b` must stay consistent - one source letter cannot need two different targets.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "str1", chars: true, values: ["a", "a", "b", "c", "c"] },
            { kind: "array", label: "str2", chars: true, values: ["c", "c", "d", "e", "e"] },
          ],
        },
        {
          title: "First pair: a → c",
          body:
            "`mapping.setdefault(a, c)` finds nothing for a, stores `a → c`, and returns c. Compare it with the needed target: `c == c`, no conflict.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "mapping", entries: [{ key: "a", value: "c", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "a → c" },
                { name: "existing", value: "none → store c" },
                { name: "compare", value: "c == c", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Second pair: a → c again",
          body:
            "The next position also asks a → c. `setdefault` now returns the stored c, and `c == c` still holds.\n\nAgreement is fine - the mapping simply stays the same.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "mapping", entries: [{ key: "a", value: "c" }] },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "a → c" },
                { name: "existing", value: "c" },
                { name: "compare", value: "c == c", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Finish the mapping: b → d, c → e",
          body:
            "Two more source letters appear: b must become d and c must become e. Neither was mapped before, so both are stored.\n\nThe final mapping is `{a: c, b: d, c: e}` - a clean chain with no conflicts.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "mapping",
              entries: [
                { key: "a", value: "c" },
                { key: "b", value: "d", state: "new" },
                { key: "c", value: "e", state: "new" },
              ],
            },
          ],
        },
        {
          title: "leetcode → codeleet: l → c, e → o",
          body:
            "Now try the second canonical example. The first pairs are `l → c` and `e → o`, both new, so the mapping starts `{l: c, e: o}`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "str1", chars: true, values: ["l", "e", "e", "t", "c", "o", "d", "e"] },
            { kind: "array", label: "str2", chars: true, values: ["c", "o", "d", "e", "l", "e", "e", "t"] },
            {
              kind: "hash",
              label: "mapping",
              entries: [
                { key: "l", value: "c" },
                { key: "e", value: "o" },
              ],
            },
          ],
        },
        {
          title: "Next pair e → d: read both values",
          body:
            "Position 2 needs `e → d`. Before deciding anything, look at what is stored: `mapping[e] = o` from earlier, but this position demands d.\n\nOne source letter, two different targets.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "mapping",
              entries: [
                { key: "l", value: "c" },
                { key: "e", value: "o", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "e → d" },
                { name: "existing", value: "o" },
                { name: "needed", value: "d" },
              ],
            },
          ],
        },
        {
          title: "o ≠ d → return False",
          body:
            "The comparison `o != d` fails, so no sequence of replacements can satisfy both positions: e would have to become o and d at once.\n\nThe function returns false immediately - no search needed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "existing", value: "o", state: "muted" },
                { name: "needed", value: "d", state: "muted" },
                { name: "equal?", value: "no", state: "active" },
              ],
            },
            { kind: "answer", label: "return", value: "false", sub: '"leetcode" cannot become "codeleet"' },
          ],
        },
        {
          title: "But a consistent mapping is not enough",
          body:
            "Watch out: a mapping can be perfectly consistent and still be impossible. For ab → ba the mapping is `{a: b, b: a}` - a two-letter cycle.\n\nApplying a → b first gives bb: the b's that still had to become a are gone forever, because classes only merge, never split.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "str1", chars: true, values: ["a", "b"], states: { 0: "active", 1: "compare" } },
            { kind: "array", label: "str2", chars: true, values: ["b", "a"] },
            {
              kind: "hash",
              label: "mapping",
              entries: [
                { key: "a", value: "b" },
                { key: "b", value: "a" },
              ],
            },
          ],
        },
        {
          title: "A spare letter breaks the cycle",
          body:
            "Pick a letter that does not appear in the target - here c. Rotate the cycle through it: a → c, then b → a, then c → b.\n\nab → cb → ca → ba. The extra letter acts as temporary storage, and it must not be a letter the target still needs.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "a → c", chars: true, values: ["c", "b"], caption: "cb" },
            { kind: "array", label: "b → a", chars: true, values: ["c", "a"], caption: "ca" },
            {
              kind: "array",
              label: "c → b",
              chars: true,
              values: ["b", "a"],
              states: { 0: "found", 1: "found" },
              caption: "ba = target",
            },
          ],
        },
        {
          title: "Count the spare letters for ccdee",
          body:
            "The target ccdee uses 3 distinct letters: c, d, e. The alphabet has 26, so `26 − 3 = 23` letters are free - plenty of temporary storage for any cycle.\n\nWith a consistent mapping and at least one spare letter, the conversion is always possible: c → e, b → d, a → c.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "set(str2)",
              entries: [
                { key: "c", value: "used" },
                { key: "d", value: "used" },
                { key: "e", value: "used" },
              ],
            },
            { kind: "calc", label: "spare letters", left: "26", op: "−", right: "3", result: "23" },
            { kind: "vars", items: [{ name: "spare?", value: "23 > 0 → yes", state: "found" }] },
          ],
        },
        {
          title: "Return true",
          body:
            "The mapping is consistent and a spare letter exists, so `len(set(str2)) < 26` is true and the function returns true.\n\nIf the target used all 26 letters, a cycle could never be rotated - the spare check is the last piece of the puzzle.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
