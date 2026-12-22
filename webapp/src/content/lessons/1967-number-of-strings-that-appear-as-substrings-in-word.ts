import type { Lesson } from "../../lib/types";

export const numberOfStringsThatAppearAsSubstrings: Lesson = {
  question: 1967,
  statement:
    "Given an array of strings `patterns` and a string `word`, return the number of strings in `patterns` that appear as a substring of `word`. A substring is a contiguous block of characters, and each pattern is counted separately.",
  example: {
    input: 'patterns = ["a", "abc", "bc", "d"], word = "abc"',
    output: "3",
    explanation: '"a", "abc" and "bc" all occur in "abc"; "d" does not.',
  },
  tags: ["String", "String Matching"],
  approaches: [
    {
      id: "membership",
      name: "Membership test per pattern",
      tagline: "Slide a window over the word for each pattern and count the hits.",
      time: "O(n·m·l) worst",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for p in patterns:",
        "    if p in word:",
        "        count += 1",
        "return count",
      ],
      code: `def num_of_strings(patterns, word):
    count = 0
    for p in patterns:
        if p in word:
            count += 1
    return count`,
      steps: [
        {
          title: "One membership test per pattern",
          body:
            "`p in word` slides a window as long as `p` across `word` and reports whether any window equals `p`. Run it once per pattern and count the hits.\n\nStart with `count = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "patterns", values: ["a", "abc", "bc", "d"] },
            { kind: "array", label: "word", chars: true, values: ["a", "b", "c"] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: '"a" is a substring → count = 1',
          body:
            'Windows of length 1: compare `"a"` with each one. Position 0 is `a` - equal, so the search stops immediately.\n\nThe `if` fires and `count` becomes 1.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              window: { from: 0, to: 0 },
              states: { 0: "compare" },
            },
            { kind: "array", label: "pattern", chars: true, values: ["a"] },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: '"abc" fits the whole word → count = 2',
          body:
            "Length 3 leaves only one window, starting at 0: `word[0:3]` is exactly `a b c`, character for character.\n\n`count` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              window: { from: 0, to: 2 },
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "c"] },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: '"bc" matches from index 1 → count = 3',
          body:
            "Length 2 windows are `ab` (index 0) and `bc` (index 1). `ab` differs at the first character, but `bc` is an exact match.\n\nOne hit is enough - `count` becomes 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              window: { from: 1, to: 2 },
              states: { 0: "muted", 1: "compare", 2: "compare" },
            },
            { kind: "array", label: "pattern", chars: true, values: ["b", "c"] },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: '"d" is nowhere in "abc"',
          body:
            "Length 1 windows are `a`, `b`, `c` - none equals `d`. The membership test is `False` for every window, so the `if` body is skipped and `count` stays 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            { kind: "array", label: "pattern", chars: true, values: ["d"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "count", value: "3" },
                { name: '"d" in "abc"', value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Three of the four patterns occur in `abc`. Each membership test may compare every window, so the worst case is O(n·m·l) for n patterns, a word of length m and patterns of length l - but the code stays trivial.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "patterns",
              values: ["a", "abc", "bc", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "answer", label: "return", value: "3", sub: "a, abc and bc occur in abc" },
          ],
        },
      ],
    },
    {
      id: "kmp",
      name: "KMP per pattern",
      tagline: "Precompute each pattern's border table so a mismatch jumps forward instead of restarting.",
      time: "O(n·(l + m))",
      space: "O(l)",
      pseudocode: [
        "pi = [0] * len(p)",
        "for i in 1..len(p)-1:",
        "    j = pi[i-1]",
        "    while j and p[i] != p[j]:",
        "        j = pi[j-1]",
        "    if p[i] == p[j]:",
        "        j += 1",
        "    pi[i] = j",
        "j = 0",
        "for ch in text:",
        "    while j and ch != p[j]:",
        "        j = pi[j-1]",
        "    if ch == p[j]:",
        "        j += 1",
        "    if j == len(p):",
        "        return True",
        "return False",
        "return sum(kmp(word, p) for p in patterns)",
      ],
      code: `def num_of_strings(patterns, word):
    def kmp(text, p):
        pi = [0] * len(p)
        for i in range(1, len(p)):
            j = pi[i - 1]
            while j and p[i] != p[j]:
                j = pi[j - 1]
            if p[i] == p[j]:
                j += 1
            pi[i] = j
        j = 0
        for ch in text:
            while j and ch != p[j]:
                j = pi[j - 1]
            if ch == p[j]:
                j += 1
            if j == len(p):
                return True
        return False
    return sum(kmp(word, p) for p in patterns)`,
      steps: [
        {
          title: "The border table pi",
          body:
            "`pi[i]` is the length of the longest proper prefix of `p[:i+1]` that is also a suffix of it. On a mismatch, KMP jumps to `pi[j-1]` instead of starting over at 0.\n\nWe trace `p = abc`; every slot starts at 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "c"] },
            { kind: "vars", items: [{ name: "pi", value: "[0, 0, 0]" }] },
          ],
        },
        {
          title: "i = 1: b vs a → π[1] = 0",
          body:
            "`j = pi[0] = 0`. Compare `p[1] = b` with `p[0] = a`: different. Since `j` is already 0, the while loop has nowhere to fall back to, the `if` does not fire, and `pi[1] = 0`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "c"], states: { 0: "compare", 1: "active" } },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "pi", value: "[0, 0, 0]" }] },
          ],
        },
        {
          title: "i = 2: c vs a → π[2] = 0",
          body:
            "`j = pi[1] = 0` again. `p[2] = c` differs from `p[0] = a`, so `pi[2] = 0` as well - `abc` has no repeated border at all.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "c"], states: { 0: "compare", 2: "active" } },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "pi", value: "[0, 0, 0]" }] },
          ],
        },
        {
          title: "Match a: j = 0 → 1",
          body:
            "Now scan the word with `j`, the number of pattern characters matched so far. `ch = a` equals `p[0]`, so `j` becomes 1.\n\nIf it had differed, the while at the top would have reset `j` using `pi` - with `j = 0` that is a no-op.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["a", "b", "c"], states: { 0: "active" } },
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "c"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "j", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Match b: j = 2",
          body: "`ch = b` equals `p[1]`, so the match grows: `j = 2`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["a", "b", "c"], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "c"], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "j", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Match c: j = 3 → return True",
          body:
            "`ch = c` equals `p[2]`, so `j` reaches `len(p) = 3`: the pattern occurs and the function returns True. No fallback was needed because `abc` has no repeated border - with `aab` (π = [0, 1, 0]) a mismatch after `aa` would jump to `j = pi[1] = 1` instead of 0.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "c"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "j", value: "3 = len(p)", state: "found" }] },
          ],
        },
        {
          title: "Every pattern: sum = 3",
          body:
            "Repeat for `a`, `bc` and `d`: the first two are found, `d` is not, so `sum(...)` is 3.\n\nEach search costs O(len(p) + len(word)), so all patterns together are O(n·(l+m)) - much better than rescanning windows repeatedly.",
          pseudoLine: 18,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "patterns",
              values: ["a", "abc", "bc", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n·(l + m)) time · O(l) space" },
          ],
        },
      ],
    },
    {
      id: "aho-corasick",
      name: "Aho-Corasick automaton",
      tagline: "One trie for all patterns, suffix links to reuse overlaps, and a single scan of the word.",
      time: "O(total pattern length + m)",
      space: "O(total pattern length)",
      pseudocode: [
        "kids, out = [{}], [set()]        # trie nodes",
        "for i, p in enumerate(patterns):",
        "    node = 0",
        "    for ch in p:",
        "        if ch not in kids[node]: create node",
        "        node = kids[node][ch]",
        "    out[node].add(i)              # pattern i ends here",
        "fail = [0] * len(kids)             # suffix links",
        "BFS from the root's children:",
        "    fail[child] = longest proper suffix in the trie",
        "hit[node] = out[node] | hit[fail[node]]",
        "node = 0",
        "for ch in word:",
        "    follow fail links until ch can be read",
        "    node = the child (or root)",
        "    seen |= hit[node]",
        "return len(seen)",
      ],
      code: `from collections import deque
def num_of_strings(patterns, word):
    kids, out = [{}], [set()]
    for i, p in enumerate(patterns):
        node = 0
        for ch in p:
            if ch not in kids[node]:
                kids[node][ch] = len(kids)
                kids.append({})
                out.append(set())
            node = kids[node][ch]
        out[node].add(i)
    fail, hit = [0] * len(kids), [set() for _ in kids]
    q = deque(kids[0].values())
    while q:
        node = q.popleft()
        for ch, nxt in kids[node].items():
            q.append(nxt)
            f = fail[node]
            while f and ch not in kids[f]:
                f = fail[f]
            fail[nxt] = kids[f].get(ch, 0)
            hit[nxt] = out[nxt] | hit[fail[nxt]]
    seen, node = set(), 0
    for ch in word:
        while node and ch not in kids[node]:
            node = fail[node]
        node = kids[node].get(ch, 0)
        seen |= hit[node]
    return len(seen)`,
      steps: [
        {
          title: "Grow one trie for all patterns",
          body:
            "Aho-Corasick shares work: every pattern is inserted into a single trie - a path from the root spells a prefix. Each node records which patterns end there in `out`.\n\nAfter inserting `a`, `abc`, `bc` and `d`, the path `a → b → c` is shared and nodes are numbered 0-6.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "0 root", value: "a→1 · b→4 · d→6", state: "active" },
                { key: "1 (a)", value: "b→2 · out: {a}" },
                { key: "2 (ab)", value: "c→3" },
                { key: "3 (abc)", value: "out: {abc}" },
                { key: "4 (b)", value: "c→5" },
                { key: "5 (bc)", value: "out: {bc}" },
                { key: "6 (d)", value: "out: {d}" },
              ],
            },
          ],
        },
        {
          title: "Mark pattern endings",
          body:
            "`out[node]` collects the indexes of the patterns ending at that node: node 1 → {a}, node 3 → {abc}, node 5 → {bc}, node 6 → {d}.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "out",
              entries: [
                { key: "1 (a)", value: "{0}  # a", state: "new" },
                { key: "3 (abc)", value: "{1}  # abc", state: "new" },
                { key: "5 (bc)", value: "{2}  # bc", state: "new" },
                { key: "6 (d)", value: "{3}  # d", state: "new" },
                { key: "0, 2, 4", value: "empty", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Suffix links by BFS",
          body:
            "`fail[node]` points to the longest proper suffix of the node's path that is also in the trie. Root children fail to 0, then `fail[ab] = b` (suffix `b` exists) and `fail[abc] = bc` (suffix `bc` exists).\n\nThis is how `abc` learns about `bc` without ever re-reading the word.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "trie with suffix links",
              entries: [
                { key: "1 (a)", value: "fail→0", state: "muted" },
                { key: "4 (b)", value: "fail→0", state: "muted" },
                { key: "6 (d)", value: "fail→0", state: "muted" },
                { key: "2 (ab)", value: "fail→4 (b)", state: "found" },
                { key: "5 (bc)", value: "fail→0", state: "muted" },
                { key: "3 (abc)", value: "fail→5 (bc)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Output links merge matches",
          body:
            "After the BFS, `hit[node] = out[node] | hit[fail[node]]`: every node inherits whatever its suffix node would match. So `hit[abc] = {abc} ∪ hit[bc] = {abc, bc}`.\n\nOne lookup at `abc` now reports both patterns.",
          pseudoLine: 11,
          codeLine: 23,
          visual: [
            {
              kind: "hash",
              label: "hit",
              entries: [
                { key: "hit[abc]", value: "{abc, bc}", state: "found" },
                { key: "hit[bc]", value: "{bc}", state: "active" },
                { key: "hit[ab]", value: "{ }", state: "muted" },
                { key: "hit[a]", value: "{a}", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "out[abc]", value: "{abc}" },
                { name: "hit[fail[abc]] = hit[bc]", value: "{bc}" },
              ],
            },
          ],
        },
        {
          title: "Scan a: node 1 adds {a}",
          body:
            "Walk the word once. From the root, `a` has a child - node 1. `seen |= hit[1]` adds `a`.",
          pseudoLine: 16,
          codeLine: 29,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["a", "b", "c"], states: { 0: "active" } },
            { kind: "hash", label: "seen", entries: [{ key: "a", value: "matched", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1 (a)" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Scan b: node 2 adds nothing",
          body:
            "`b` has a child at node 1 - node 2 (`ab`). But `hit[2]` is empty: `ab` ends no pattern, and its suffix node `b` ends none either.",
          pseudoLine: 16,
          codeLine: 29,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "a", value: "matched", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2 (ab)" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Scan c: node 3 adds two at once",
          body:
            "`c` leads to node 3 (`abc`). `hit[3] = {abc, bc}`, so this single step adds both - the payoff of the output links.",
          pseudoLine: 16,
          codeLine: 29,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "a", value: "matched", state: "found" },
                { key: "abc", value: "matched", state: "found" },
                { key: "bc", value: "matched", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3 (abc)" },
                { name: "count", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every pattern that occurs somewhere is in `seen`, so `len(seen) = 3`.\n\nBuilding the automaton costs O(total pattern length) and the scan O(word length) - the best of the three approaches, at the price of more machinery.",
          pseudoLine: 17,
          codeLine: 30,
          visual: [
            {
              kind: "array",
              label: "patterns",
              values: ["a", "abc", "bc", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "answer", label: "return", value: "3", sub: "one trie · one scan of the word" },
          ],
        },
      ],
    },
  ],
};
