import type { Lesson } from "../../lib/types";

export const numberOfValidWordsForEachPuzzle: Lesson = {
  question: 1178,
  statement:
    "A word is valid for a puzzle when it contains the puzzle's first letter and every one of its letters appears in the puzzle. Given `words` and `puzzles`, return an array where `answer[i]` is the number of valid words for `puzzles[i]`.",
  example: {
    input: 'words = ["aaaa","asas","able","ability","actt","actor","access"], puzzles = ["aboveyz","abrodyz","abslute","absoryz","actresz","gaswxyz"]',
    output: "[1, 1, 3, 2, 4, 0]",
    explanation:
      'For "aboveyz" only "aaaa" qualifies; for "actresz" the words "aaaa", "asas", "actt" and "access" qualify; no word contains "g" so "gaswxyz" gets 0.',
  },
  tags: ["Hash Table", "String", "Bit Manipulation", "Trie"],
  approaches: [
    {
      id: "check-every-word",
      name: "Check every word",
      tagline: "For each puzzle, test each word with two set conditions. No index, no shortcuts.",
      time: "O(m · n · l)",
      space: "O(l)",
      pseudocode: [
        "result = []",
        "for puzzle in puzzles:",
        "    letters, first = set(puzzle), puzzle[0]",
        "    count = 0",
        "    for word in words:",
        "        if first in word and set(word) <= letters:",
        "            count += 1",
        "    result.append(count)",
        "return result",
      ],
      code: `def find_num_of_valid_words(words, puzzles):
    result = []
    for puzzle in puzzles:
        letters, first = set(puzzle), puzzle[0]
        count = 0
        for word in words:
            if first in word and set(word) <= letters:
                count += 1
        result.append(count)
    return result`,
      steps: [
        {
          title: "Puzzle aboveyz: first letter a",
          body:
            "For each puzzle, a word is valid when it contains `puzzle[0]` **and** every letter of the word is in the puzzle. Start with `aboveyz`: letters `{a,b,o,v,e,y,z}` and mandatory first letter `a`.\n\nThen try every word - literal and simple.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "puzzle",
              chars: true,
              values: ["a", "b", "o", "v", "e", "y", "z"],
              states: { 0: "active" },
              pointers: [{ name: "first", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "a" },
                { name: "letters", value: "{a,b,o,v,e,y,z}" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: '"aaaa" is valid',
          body:
            'Word 1: `"aaaa"`. Its set of letters is `{a}`: it contains `a`, and `{a} ⊆ {a,b,o,v,e,y,z}`.\n\nBoth conditions pass, so `count = 1`.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "a", "a", "a"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "hash", label: "set(word)", entries: [{ key: "a", value: "⊆ puzzle", state: "found" }] },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: '"asas" is rejected: s is missing',
          body:
            "Set `{a,s}` contains the first letter `a`, but `s` is not in `aboveyz`, so the subset test fails and the word is skipped.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "s", "a", "s"],
              states: { 0: "visited", 1: "compare", 2: "visited", 3: "compare" },
            },
            {
              kind: "hash",
              label: "set(word)",
              entries: [
                { key: "a", value: "in puzzle", state: "found" },
                { key: "s", value: "missing", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: '"able" is rejected: l is missing',
          body:
            "`{a,b,e,l}`: `a`, `b`, `e` are in the puzzle but `l` is not, so the word is rejected.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "l", "e"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "visited" },
            },
            {
              kind: "hash",
              label: "set(word)",
              entries: [
                { key: "a", value: "in puzzle", state: "found" },
                { key: "b", value: "in puzzle", state: "found" },
                { key: "e", value: "in puzzle", state: "found" },
                { key: "l", value: "missing", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The rest also fail",
          body:
            "`actt` → `{a,c,t}`: `c` and `t` are missing. `actor`, `ability` and `access` fail the same way.\n\nSo `aboveyz` ends with `count = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "set(word) for actt",
              entries: [
                { key: "a", value: "in puzzle", state: "found" },
                { key: "c", value: "missing", state: "muted" },
                { key: "t", value: "missing", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Puzzle actresz: count 4",
          body:
            'Now `actresz` = `{a,c,t,r,e,s,z}` with first letter `a`: `aaaa` ✓, `asas` ✓, `actt` ✓ (c and t are here now), `access` ✓ → 4. `able` (l), `ability` (i,l,y) and `actor` (o) still fail.\n\nFinishing every puzzle this way gives `[1, 1, 3, 2, 4, 0]` - but the double loop is expensive: every puzzle rescans every word.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "puzzle",
              chars: true,
              values: ["a", "c", "t", "r", "e", "s", "z"],
              states: { 0: "active" },
              pointers: [{ name: "first", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "aboveyz", value: "1" },
                { name: "actresz", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer",
          body:
            "`[1, 1, 3, 2, 4, 0]`.\n\nWorst case this is `O(m · n · l)`: for each of the `m` puzzles, test each of the `n` words, each test touching up to `l` letters.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "[1, 1, 3, 2, 4, 0]", sub: "brute force · O(m·n·l)" }],
        },
      ],
    },
    {
      id: "trie-dfs",
      name: "Trie + constrained DFS",
      tagline: "Insert each word's sorted letter set into a trie, then walk only paths the puzzle allows.",
      time: "O(n · l + m · paths)",
      space: "O(n · l)",
      pseudocode: [
        "trie = {}",
        "for word in words:",
        "    letters = sorted(set(word))",
        "    if len(letters) > 7: continue",
        "    insert letters, increment end count at the last node",
        "def search(node, puzzle, start, first, met_first):",
        "    total = end count if met_first else 0",
        "    for i in range(start, len(puzzle)):",
        "        if puzzle[i] in node:",
        "            total += search(child, i+1, met_first or puzzle[i] == first)",
        "    return total",
        "for each puzzle: answer = search(trie, sorted(puzzle), 0, puzzle[0], False)",
        "return answers",
      ],
      code: `def find_num_of_valid_words(words, puzzles):
    trie = {}
    for word in words:
        letters = sorted(set(word))
        if len(letters) > 7:
            continue
        node = trie
        for ch in letters:
            node = node.setdefault(ch, {})
        node['$'] = node.get('$', 0) + 1

    def search(node, puzzle, start, first, met_first):
        total = node.get('$', 0) if met_first else 0
        for i in range(start, len(puzzle)):
            if puzzle[i] in node:
                total += search(node[puzzle[i]], puzzle, i + 1, first,
                                met_first or puzzle[i] == first)
        return total

    return [search(trie, sorted(p), 0, p[0], False) for p in puzzles]`,
      steps: [
        {
          title: "Words become sorted letter sets",
          body:
            "First reduce every word to its **distinct** letters, sorted - duplicates inside a word never matter. `aaaa → [a]`, `asas → [a,s]`, `able → [a,b,e,l]`.\n\nA word with more than 7 distinct letters can never fit a 7-letter puzzle, so it is skipped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "sorted(set(word))",
              entries: [
                { key: "aaaa", value: "[a]" },
                { key: "asas", value: "[a, s]" },
                { key: "able", value: "[a, b, e, l]" },
                { key: "ability", value: "[a, b, i, l, t, y]" },
                { key: "actt", value: "[a, c, t]" },
                { key: "actor", value: "[a, c, o, r, t]" },
                { key: "access", value: "[a, c, e, s]" },
              ],
            },
          ],
        },
        {
          title: "Shared prefixes merge into a trie",
          body:
            "Inserting those lists into a trie merges common prefixes: every word starts with `a`, then `b`, `c` or `s`... Each node also counts how many words **end** there (`$`).\n\nA root-to-node path spells a letter set, and any node on the path is a prefix of some word.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "trie node → children · ends",
              entries: [
                { key: "root", value: "a" },
                { key: "a", value: "b c s · $1" },
                { key: "ab", value: "e i" },
                { key: "ac", value: "e o t" },
                { key: "as", value: "$1" },
                { key: "abe", value: "l" },
                { key: "ace", value: "s" },
                { key: "act", value: "$1" },
              ],
            },
          ],
        },
        {
          title: "Search aboveyz: start at the root",
          body:
            "The puzzle letters are sorted once - `abevoyz` - and the DFS only moves **forward** through them, so no path revisits a letter.\n\n`met_first` starts `False`: a branch only counts words once it has met the mandatory first letter `a`.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "search", args: "node=root · start=0 · met_first=False", state: "active" }],
            },
            {
              kind: "array",
              label: "sorted(puzzle)",
              chars: true,
              values: ["a", "b", "e", "o", "v", "y", "z"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Take a: met_first becomes true",
          body:
            "At `i = 0` the letter `a` is a child of the root, so recurse into node `a` with `start = 1` and `met_first = True`.\n\nNode `a` marks one word end (from `aaaa`), so this frame's `total` starts at 1.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search", args: "node=a · start=1 · met_first=True", state: "active" },
                { name: "search", args: "node=root · start=0 · met_first=False", state: "waiting" },
              ],
            },
            { kind: "hash", label: "node a", entries: [{ key: "children", value: "b c s" }, { key: "$", value: "1", state: "found" }] },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Push deeper: a → b → e",
          body:
            "From `a` the DFS tries the remaining puzzle letters in order: `b` exists → node `ab`; `e` exists → node `abe`. At `abe` the child `l` never appears among the remaining puzzle letters, and `o, v, y, z` are not children at all - every branch dies and returns 0.\n\nPruning keeps the search tiny: only letter sets that really occur are visited.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search", args: "node=abe · start=3 · met_first=True", state: "active" },
                { name: "search", args: "node=ab · start=2 · met_first=True", state: "waiting" },
                { name: "search", args: "node=a · start=1 · met_first=True", state: "waiting" },
                { name: "search", args: "node=root · start=0 · met_first=False", state: "waiting" },
              ],
            },
            { kind: "hash", label: "node abe", entries: [{ key: "children", value: "l" }, { key: "$", value: "0", state: "muted" }] },
            { kind: "vars", items: [{ name: "returns", value: "0" }] },
          ],
        },
        {
          title: "aboveyz = 1, actresz = 4",
          body:
            "Back at node `a` nothing else matches, so `aboveyz` returns 1.\n\nFor `actresz` (sorted `acerstz`) the DFS reaches four end nodes: `a` (`aaaa`), `a→s` (`asas`), `a→c→t` (`actt`), `a→c→e→s` (`access`) → 4.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "search", args: "node=a · returning 4", state: "returning" }],
            },
            {
              kind: "hash",
              label: "end nodes hit by actresz",
              entries: [
                { key: "a", value: "$1" },
                { key: "a→s", value: "$1" },
                { key: "a→c→t", value: "$1" },
                { key: "a→c→e→s", value: "$1" },
              ],
            },
            { kind: "vars", items: [{ name: "actresz", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Answer",
          body:
            "`[1, 1, 3, 2, 4, 0]`.\n\nEach puzzle only walks trie paths whose letters all appear in it - far fewer than `n` words in practice, though the worst case is still exponential in the puzzle length.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "[1, 1, 3, 2, 4, 0]", sub: "trie + DFS" }],
        },
      ],
    },
    {
      id: "bitmask-subsets",
      name: "Bitmask subsets",
      tagline: "One integer per word, then 64 subset lookups per puzzle - no words touched again.",
      time: "O(n · l + m · 64)",
      space: "O(n)",
      pseudocode: [
        "count = {}",
        "for word in words:",
        "    mask = OR of 1 << (ord(ch)-ord('a')) for ch in word",
        "    count[mask] += 1",
        "result = []",
        "for puzzle in puzzles:",
        "    first = 1 << (ord(puzzle[0])-ord('a'))",
        "    rest = [1 << (ord(ch)-ord('a')) for ch in puzzle[1:]]",
        "    total = 0",
        "    for sub in range(64):",
        "        mask = first",
        "        for i in range(6):",
        "            if sub >> i & 1: mask |= rest[i]",
        "        total += count.get(mask, 0)",
        "    result.append(total)",
        "return result",
      ],
      code: `def find_num_of_valid_words(words, puzzles):
    count = {}
    for word in words:
        mask = 0
        for ch in word:
            mask |= 1 << (ord(ch) - ord('a'))
        count[mask] = count.get(mask, 0) + 1
    result = []
    for puzzle in puzzles:
        first = 1 << (ord(puzzle[0]) - ord('a'))
        rest = [1 << (ord(ch) - ord('a')) for ch in puzzle[1:]]
        total = 0
        for sub in range(64):
            mask = first
            for i in range(6):
                if sub >> i & 1:
                    mask |= rest[i]
            total += count.get(mask, 0)
        result.append(total)
    return result`,
      steps: [
        {
          title: "Letters become bits",
          body:
            "Give each letter one bit: `a = 1 << 0`, `b = 1 << 1`, ..., `z = 1 << 25`. OR-ing a word's bits collapses it to a single integer describing its distinct letters.\n\nFor `asas`: `a | s | a | s = 1 | 262144 = 262145`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "s", "a", "s"],
              states: { 0: "active", 1: "active", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "bit per letter",
              entries: [
                { key: "a", value: "1 << 0 = 1" },
                { key: "s", value: "1 << 18 = 262144" },
              ],
            },
            { kind: "calc", label: "mask", left: "1", op: "|", right: "262144", result: "262145" },
          ],
        },
        {
          title: "Count identical masks",
          body:
            "Words with the same letter set share a mask, so store `count[mask] += 1` instead of keeping the words. In this example every word has a different set, so each mask counts 1.\n\nSets are shown by their letters here; the code stores the integer key.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count[mask]",
              entries: [
                { key: "{a}", value: "1" },
                { key: "{a,s}", value: "1" },
                { key: "{a,b,e,l}", value: "1" },
                { key: "{a,b,i,l,t,y}", value: "1" },
                { key: "{a,c,t}", value: "1" },
                { key: "{a,c,o,r,t}", value: "1" },
                { key: "{a,c,e,s}", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Puzzle aboveyz: a is mandatory",
          body:
            "A valid word's mask must be a **subset** of the puzzle's 7 bits and must contain `puzzle[0]`. So start `mask` at `first` and enumerate the 64 subsets of the other 6 letters.\n\n`aboveyz`: `first = {a}`, rest = `{b, o, v, e, y, z}`; each subset is encoded by a 6-bit number `sub`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "puzzle",
              chars: true,
              values: ["a", "b", "o", "v", "e", "y", "z"],
              states: { 0: "active" },
              pointers: [{ name: "first", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "{a}" },
                { name: "sub", value: "0..63" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "sub = 0 → mask {a} → +1",
          body:
            "`sub = 0` selects none of the rest, so `mask = {a}`. The lookup `count[{a}] = 1` (the word `aaaa`) adds 1 → `total = 1`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "vars", items: [{ name: "sub", value: "0" }, { name: "mask", value: "{a}" }, { name: "total", value: "1", state: "found" }] },
            { kind: "hash", label: "count", entries: [{ key: "{a}", value: "1", state: "found" }] },
          ],
        },
        {
          title: "sub = 1 → mask {a,b} → +0",
          body:
            "`sub = 1` adds bit 0 = `b`: mask `{a,b}`. No word has exactly that set (`able` also needs `e` and `l`), so the count is 0.\n\nThe remaining 62 subsets of `aboveyz` add nothing either - `total` stays 1.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "vars", items: [{ name: "sub", value: "1" }, { name: "mask", value: "{a,b}" }, { name: "total", value: "1" }] },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "{a}", value: "1" },
                { key: "{a,b}", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Puzzle actresz: rest bits c t r e s z",
          body:
            "`first = {a}` and the rest map to bits 0..5 in order: `c=bit0, t=bit1, r=bit2, e=bit3, s=bit4, z=bit5`.\n\nNow the subsets that hit a stored mask are the interesting moments.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "puzzle",
              chars: true,
              values: ["a", "c", "t", "r", "e", "s", "z"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "rest[i]",
              entries: [
                { key: "0", value: "c" },
                { key: "1", value: "t" },
                { key: "2", value: "r" },
                { key: "3", value: "e" },
                { key: "4", value: "s" },
                { key: "5", value: "z" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "sub = 0 → {a} → total 1",
          body: "The empty selection gives mask `{a}`, which matches `aaaa` → `total = 1`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "vars", items: [{ name: "sub", value: "0" }, { name: "mask", value: "{a}" }, { name: "total", value: "1", state: "found" }] },
            { kind: "hash", label: "count", entries: [{ key: "{a}", value: "1", state: "found" }] },
          ],
        },
        {
          title: "sub = 3 → {a,c,t} → total 2",
          body:
            "`sub = 3 = 0b000011` sets bits 0 and 1 → `c` and `t`, so mask `{a,c,t}` matches `actt` → `total = 2`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "vars", items: [{ name: "sub", value: "0b000011" }, { name: "mask", value: "{a,c,t}" }, { name: "total", value: "2", state: "found" }] },
            { kind: "hash", label: "count", entries: [{ key: "{a,c,t}", value: "1", state: "found" }] },
          ],
        },
        {
          title: "sub = 16 → {a,s} → total 3",
          body:
            "Bit 4 is `s`: `sub = 16 = 0b010000` → mask `{a,s}` matches `asas` → `total = 3`.\n\nSkipped values such as `sub = 1` or `2` add 0 - only masks that exist in `count` matter.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "vars", items: [{ name: "sub", value: "0b010000" }, { name: "mask", value: "{a,s}" }, { name: "total", value: "3", state: "found" }] },
            { kind: "hash", label: "count", entries: [{ key: "{a,s}", value: "1", state: "found" }] },
          ],
        },
        {
          title: "sub = 25 → {a,c,e,s} → total 4",
          body:
            "`25 = 0b011001` sets bits 0, 3 and 4 → `c, e, s`, so mask `{a,c,e,s}` matches `access` → `total = 4`.\n\nThe other 59 subsets miss, so `actresz` answers 4.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            { kind: "vars", items: [{ name: "sub", value: "0b011001" }, { name: "mask", value: "{a,c,e,s}" }, { name: "total", value: "4", state: "found" }] },
            { kind: "hash", label: "count", entries: [{ key: "{a,c,e,s}", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Answer",
          body:
            "`[1, 1, 3, 2, 4, 0]`.\n\nPer puzzle the work is fixed at 64 subset lookups, no matter how many words exist. Building the count map is one pass over the words: `O(n·l + m·64)` overall.",
          pseudoLine: 16,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1, 1, 3, 2, 4, 0]",
              sub: "O(n·l + m·64) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
