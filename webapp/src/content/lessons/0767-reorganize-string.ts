import type { Lesson } from "../../lib/types";

export const reorganizeString: Lesson = {
  question: 767,
  statement:
    "Given a string `s`, rearrange its characters so that no two adjacent characters are the same. Return any valid rearrangement, or `\"\"` if it is impossible.",
  example: {
    input: 's = "aab"',
    output: '"aba"',
    explanation: "The two a's must be separated, so one valid arrangement is \"aba\".",
  },
  tags: ["String", "Hash Table", "Greedy", "Heap (Priority Queue)", "Counting"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Build the string one character at a time, trying every letter that differs from the previous one.",
      time: "O(n!) worst case",
      space: "O(n) recursion + counts",
      pseudocode: [
        "counts = count of each character",
        "if max(counts) > (n + 1) // 2: return \"\"",
        "path = []                    # the string being built",
        "def dfs(prev):",
        "    if len(path) == n: return True",
        "    for ch in counts:",
        "        if counts[ch] and ch != prev:",
        "            place ch: counts[ch] -= 1, path.append(ch)",
        "            if dfs(ch): return True",
        "            undo: path.pop(), counts[ch] += 1",
        "    return False",
        "dfs(\"\")",
        "return \"\".join(path)",
      ],
      code: `from collections import Counter

def reorganize(s):
    counts = Counter(s)
    if max(counts.values()) > (len(s) + 1) // 2:
        return ""
    path = []
    def dfs(prev):
        if len(path) == len(s):
            return True
        for ch in counts:
            if counts[ch] and ch != prev:
                counts[ch] -= 1
                path.append(ch)
                if dfs(ch):
                    return True
                path.pop()
                counts[ch] += 1
        return False
    dfs("")
    return "".join(path)`,
      steps: [
        {
          title: "Count the letters",
          body:
            "The only thing that can make an arrangement impossible is a letter that appears too often - somewhere it would be forced next to itself.\n\nSo first count: `a` appears twice, `b` once, and the string has length 3.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "active" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Check the busiest letter fits",
          body:
            "A letter with count `c` needs `c - 1` other characters to separate its copies, so we need `max_count ≤ (n + 1) // 2`.\n\nHere `(3 + 1) // 2 = 2` and the busiest letter has 2 copies: `2 ≤ 2`, so an arrangement exists and we may start building.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "slots for the busiest letter",
              left: "3 + 1",
              op: "//",
              right: "2",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "max count", value: "2" },
                { name: "fits?", value: "2 ≤ 2 → yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "prev = '' → place 'a'",
          body:
            "`dfs` builds the answer one character at a time and only remembers the previous character.\n\nAt the start `prev = ''`, so every letter is allowed. The first key is `a` with `counts[a] = 2 > 0`: place it - its count drops to 1 and the path becomes `\"a\"`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "prev='a'", state: "active" },
                { name: "dfs", args: "prev=''", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", chars: true, values: ["a"], states: { 0: "active" } },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "'a' is blocked → try 'b'",
          body:
            "Inside the child call `prev = 'a'`. The loop reaches `a` again, but `ch != prev` fails - it is skipped without touching the counts.\n\nThe next key is `b` with count 1, and `b` differs from `prev`: allowed.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "prev='a'", state: "active" },
                { name: "dfs", args: "prev=''", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1", state: "muted" },
                { key: "b", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "'a'" },
                { name: "ch = 'a'", value: "blocked", state: "muted" },
                { name: "ch = 'b'", value: "allowed", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Place 'b': path = 'ab'",
          body:
            "Placing `b` decrements its count to 0 and appends it: the path is now `\"ab\"`.\n\nThe recursive call continues with `prev = 'b'`, so the parent frames stay on the stack waiting.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "prev='b'", state: "active" },
                { name: "dfs", args: "prev='a'", state: "waiting" },
                { name: "dfs", args: "prev=''", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["a", "b"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Place the last 'a'",
          body:
            "`prev = 'b'`: `b` has count 0, `a` has count 1 - place `a`. The path becomes `\"aba\"` and every count is 0.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "prev='a'", state: "active" },
                { name: "dfs", args: "prev='b'", state: "waiting" },
                { name: "dfs", args: "prev='a'", state: "waiting" },
                { name: "dfs", args: "prev=''", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "len(path) = 3 = n → return True",
          body:
            "The base case fires: the path is complete and no two neighbours are equal, so `dfs` returns `True`.\n\nEach waiting call sees `True` and returns it too - this branch is never undone.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "prev='a'", state: "returning" },
                { name: "dfs", args: "prev='b'", state: "returning" },
                { name: "dfs", args: "prev='a'", state: "returning" },
                { name: "dfs", args: "prev=''", state: "returning" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(path)", value: "3" },
                { name: "n", value: "3" },
                { name: "result", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unwind with the answer",
          body:
            "The top-level call joins the path: `\"aba\"`.\n\nOn a less friendly string a branch can run out of legal letters, return `False`, and the undo lines (`path.pop()`, `counts[ch] += 1`) restore the state before the next attempt - that is the whole backtracking story.",
          pseudoLine: 13,
          codeLine: 21,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Every failed branch is explored completely. The feasibility check prunes a lot, but the worst case still grows factorially with the number of distinct letters.",
          },
          visual: [
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"aba"', sub: "no equal neighbours" },
          ],
        },
      ],
    },
    {
      id: "greedy-most-frequent",
      name: "Greedy: most frequent allowed",
      tagline: "At every position spend the letter with the largest remaining count - as long as it differs from the previous one.",
      time: "O(n · a), a = distinct letters",
      space: "O(a)",
      pseudocode: [
        "counts = count of each character",
        "if max(counts) > (n + 1) // 2: return \"\"",
        "result = []",
        "repeat n times:",
        "    allowed = chars with count > 0 that differ from result[-1]",
        "    pick = the allowed char with the largest count",
        "    result.append(pick), counts[pick] -= 1",
        "return \"\".join(result)",
      ],
      code: `from collections import Counter

def reorganize(s):
    counts = Counter(s)
    if max(counts.values()) > (len(s) + 1) // 2:
        return ""
    result = []
    for _ in range(len(s)):
        allowed = [ch for ch in counts if counts[ch] and (not result or ch != result[-1])]
        pick = max(allowed, key=counts.get)
        result.append(pick)
        counts[pick] -= 1
    return "".join(result)`,
      steps: [
        {
          title: "Count the letters",
          body:
            "Same starting point: `counts = {a: 2, b: 1}` and `n = 3`.\n\nThe greedy will fill the result left to right instead of exploring a tree.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b"] },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "result", value: '""' }] },
          ],
        },
        {
          title: "Feasibility first",
          body:
            "Before placing anything, check that the busiest letter fits: `(3 + 1) // 2 = 2` available slots and `max = 2` copies - exactly enough.\n\nIf the maximum were larger, no arrangement could exist and we would return `\"\"` immediately.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "slots", left: "3 + 1", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "max count", value: "2" },
                { name: "fits?", value: "2 ≤ 2 → yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Round 1: compare a = 2 vs b = 1",
          body:
            "With no previous character both letters are allowed. The counts are `a = 2` and `b = 1`, so `2 > 1` and the greedy picks `a` - the letter that could get stuck is spent as early as possible.\n\nAppend it and decrement: `counts[a] = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts (before the pick)",
              entries: [
                { key: "a", value: "2", state: "active" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "calc", label: "a vs b", left: "a: 2", op: "vs", right: "b: 1", result: "pick a", verdict: "match", verdictText: "largest count wins" },
            { kind: "array", label: "result", chars: true, values: ["a"], states: { 0: "active" } },
          ],
        },
        {
          title: "Round 2: 'a' is filtered out",
          body:
            "`result[-1] = 'a'`, so `a` is not allowed this round even though it still has 1 copy. Only `b` survives the filter, with count 1 - it is picked automatically.\n\nResult `\"ab\"`, and `b` drops to 0.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "counts (before the pick)",
              entries: [
                { key: "a", value: "1", state: "muted" },
                { key: "b", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "'a'" },
                { name: "allowed", value: "[b]" },
                { name: "pick", value: "b", state: "found" },
              ],
            },
            { kind: "array", label: "result", chars: true, values: ["a", "b"], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Round 3: only 'a' is left",
          body:
            "`prev = 'b'`, so `b` is filtered out (and it is empty anyway). `a` has count 1: pick it.\n\nResult `\"aba\"`, all counts 0 - the loop is done.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts (before the pick)",
              entries: [
                { key: "a", value: "1", state: "active" },
                { key: "b", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", label: "after placing", left: "1", op: "−", right: "1", result: "0" },
            { kind: "array", label: "result", chars: true, values: ["a", "b", "a"], states: { 0: "visited", 1: "visited", 2: "active" } },
          ],
        },
        {
          title: "Return the built string",
          body:
            "All `n = 3` rounds finished, so `\"aba\"` is returned.\n\nThe greedy is correct because a letter only ever becomes a problem when it is the most frequent one - placing it whenever it is legal keeps it from being cornered at the end.",
          pseudoLine: 8,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why spending the max is safe",
            text: "If two neighbours were ever equal, the second copy could have been placed earlier. Always taking the largest legal count is exactly that exchange argument.",
          },
          visual: [{ kind: "answer", label: "return", value: '"aba"', sub: "greedy completed" }],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap of counts",
      tagline: "Pop the two most frequent letters, append both, push back what is left - one pair per round.",
      time: "O(n log a)",
      space: "O(a)",
      pseudocode: [
        "counts = count of each character",
        "if max(counts) > (n + 1) // 2: return \"\"",
        "heap = max-heap of (count, char)",
        "result = []",
        "while heap has 2 or more entries:",
        "    pop the two most frequent: (c1, ch1), (c2, ch2)",
        "    append ch1 then ch2",
        "    if c1 - 1 > 0: push (c1 - 1, ch1) back",
        "    if c2 - 1 > 0: push (c2 - 1, ch2) back",
        "if heap is not empty: append its only char",
        "return \"\".join(result)",
      ],
      code: `import heapq
from collections import Counter

def reorganize(s):
    counts = Counter(s)
    if max(counts.values()) > (len(s) + 1) // 2:
        return ""
    heap = [(-cnt, ch) for ch, cnt in counts.items()]
    heapq.heapify(heap)
    result = []
    while len(heap) > 1:
        c1, ch1 = heapq.heappop(heap)
        c2, ch2 = heapq.heappop(heap)
        result += [ch1, ch2]
        if c1 + 1 < 0:
            heapq.heappush(heap, (c1 + 1, ch1))
        if c2 + 1 < 0:
            heapq.heappush(heap, (c2 + 1, ch2))
    if heap:
        result.append(heap[0][1])
    return "".join(result)`,
      steps: [
        {
          title: "Count and check feasibility",
          body:
            "Count the letters as before: `a: 2, b: 1`, and verify `2 ≤ (3 + 1) // 2 = 2`.\n\nThe heap version keeps the same idea as the greedy - always spend the most frequent letter - but uses a heap so the maximum is found in `O(log a)` instead of scanning all counts.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "calc", label: "slots", left: "3 + 1", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Build the max-heap",
          body:
            "Python's `heapq` is a min-heap, so we store **negative** counts: `(-2, 'a')` and `(-1, 'b')`. The smallest tuple is then the most frequent letter.\n\nThe heap has 2 entries - enough for the loop to run.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "max-heap (top row = max)",
              entries: [
                { key: "a", value: "2 (stored as −2)", state: "active" },
                { key: "b", value: "1 (stored as −1)" },
              ],
            },
            { kind: "vars", items: [{ name: "len(heap)", value: "2" }, { name: "result", value: '""' }] },
          ],
        },
        {
          title: "Pop the two most frequent",
          body:
            "`len(heap) > 1`, so pop twice: first `(-2, 'a')`, then `(-1, 'b')`. These are the two letters with the largest remaining counts.\n\nThe heap is empty until we push the leftovers back.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "vars", items: [{ name: "c1, ch1", value: "−2, 'a'" }, { name: "c2, ch2", value: "−1, 'b'" }] },
            { kind: "hash", label: "heap after pops", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Append 'ab' and push back leftovers",
          body:
            "Append both letters - they differ by construction, because the heap holds distinct characters: `result = \"ab\"`.\n\nNow compute the remainders: `a` had 2 → 1 left, `b` had 1 → 0 left. Only `a` is pushed back.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "a remaining", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "b remaining", left: "1", op: "−", right: "1", result: "0" },
            { kind: "hash", label: "heap after pushes", entries: [{ key: "a", value: "1 (stored as −1)", state: "new" }] },
            { kind: "array", label: "result", chars: true, values: ["a", "b"], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "One entry left → append it",
          body:
            "`len(heap) = 1`, so the while loop stops. The leftover letter `a` cannot be paired with anything else - append it directly.\n\nFeasibility guarantees it differs from the last appended letter: `result[-1] = 'b'`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "heap", entries: [{ key: "a", value: "1", state: "active" }] },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "Return 'aba'",
          body:
            "Join the result: `\"aba\"`.\n\nWith `a` distinct letters the heap holds at most `a` entries, and every letter is pushed/popped a constant number of times: `O(n log a)` time, `O(a)` space.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [{ kind: "answer", label: "return", value: '"aba"', sub: "O(n log a) · O(a) space" }],
        },
      ],
    },
  ],
};
