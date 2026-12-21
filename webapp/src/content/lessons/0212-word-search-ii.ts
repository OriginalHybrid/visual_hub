import type { Lesson } from "../../lib/types";

/** Canonical LeetCode board. */
const board: string[][] = [
  ["o", "a", "a", "n"],
  ["e", "t", "a", "e"],
  ["i", "h", "k", "r"],
  ["i", "f", "l", "v"],
];

/** A copy of the board with some cells overwritten. */
const marked = (marks: [number, number, string][]): string[][] => {
  const out = board.map((row) => [...row]);
  for (const [r, c, ch] of marks) out[r][c] = ch;
  return out;
};

export const wordSearchII: Lesson = {
  question: 212,
  statement:
    "Given an `m × n` `board` of characters and a list of `words`, return every word that can be traced through horizontally or vertically adjacent cells. The same cell may not be used twice inside one word, but different words may reuse cells.",
  example: {
    input:
      'board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]',
    output: '["eat","oath"]',
    explanation:
      "oath = o(0,0) → a(0,1) → t(1,1) → h(2,1) and eat = e(1,3) → a(1,2) → t(1,1). No 'p' exists for pea, and r(2,3) has no neighbouring 'a' for rain.",
  },
  tags: ["Array", "String", "Backtracking", "Trie", "Matrix"],
  approaches: [
    {
      id: "dfs-per-word",
      name: "Search each word separately",
      tagline: "Run the Word Search backtracking once per word - simple, but the whole board is re-walked every time.",
      time: "O(W · m · n · 3ᴸ)",
      space: "O(L)",
      pseudocode: [
        "def dfs(i, j, k, word):",
        "    if k == len(word): return True",
        "    if (i, j) off board or used[i][j] or board[i][j] != word[k]:",
        "        return False",
        "    used[i][j] = True",
        "    for (di, dj) in 4 directions:",
        "        if dfs(i + di, j + dj, k + 1, word): return True",
        "    used[i][j] = False",
        "    return False",
        "for word in words:",
        "    if any start cell finds word:",
        "        result.append(word)",
        "return result",
      ],
      code: `def find_words(board, words):
    rows, cols = len(board), len(board[0])
    used = [[False] * cols for _ in range(rows)]
    result = []

    def dfs(i, j, k, word):
        if k == len(word):
            return True
        if i < 0 or i >= rows or j < 0 or j >= cols:
            return False
        if used[i][j] or board[i][j] != word[k]:
            return False
        used[i][j] = True
        found = any(dfs(i + di, j + dj, k + 1, word)
                    for di, dj in ((0, 1), (0, -1), (1, 0), (-1, 0)))
        used[i][j] = False
        return found

    for word in words:
        if any(dfs(i, j, 0, word)
               for i in range(rows) for j in range(cols)):
            result.append(word)
    return result`,
      steps: [
        {
          title: "Word 'oath': try start (0,0)",
          body:
            "The outer loop takes the words one at a time, and for each word every cell is a potential start through `any`. At (0,0): `board[0][0] = 'o'` and `word[0] = 'o'` - equal, so the DFS descends instead of rejecting.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,0": "active" } },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["o", "a", "t", "h"],
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0, k=0)", args: "'o' = 'o'", state: "active" }],
            },
          ],
        },
        {
          title: "Mark (0,0), head right: 'a'",
          body:
            "`used[0][0] = True` so this cell cannot be reused inside the same word. Then the four directions are tried; right is (0,1) with `board[0][1] = 'a'`, exactly `word[1]`.\n\nThe check passes and a new frame starts there.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,0": "visited", "0,1": "active" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["o", "a", "t", "h"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 1, k=1)", args: "'a' = 'a'", state: "active" },
                { name: "dfs(0, 0, k=0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "From (0,1): 'a' fails, 't' matches",
          body:
            "Neighbours of (0,1) are tested in order: right, left, down, up. (0,2) holds `'a'`, but `word[2] = 't'` → reject. (0,0) is used → skip. (1,1) holds `'t'` = `word[2]` → descend.\n\nEvery candidate is compared before the direction decision is made.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "compare", "1,1": "active" },
            },
            {
              kind: "hash",
              label: "neighbours of (0,1)",
              entries: [
                { key: "(0,2)", value: "'a' ≠ 't'", state: "muted" },
                { key: "(0,0)", value: "used → skip", state: "muted" },
                { key: "(1,1)", value: "'t' = 't'", state: "found" },
              ],
            },
          ],
        },
        {
          title: "h at (2,1) → word found",
          body:
            "From (1,1), down is (2,1): `board[2][1] = 'h'` = `word[3]`, so `dfs(2, 1, k=3)` starts, marks the cell and recurses with `k = 4`.\n\nThe first check of those next calls is `k == len(word)` → `4 == 4` → True, so True travels back, 'oath' is appended to the result, and the search unwinds restoring every `used` cell.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "0,0": "found", "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "4" },
                { name: "len(word)", value: "4" },
                { name: "result", value: "['oath']", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Word 'pea': no 'p' on the board",
          body:
            "The next word restarts the whole scan from scratch. Every call compares `board[i][j]` with `word[0] = 'p'` - and the board contains no `'p'` at all, so all 16 starts are rejected.\n\nThis is the waste: the board is walked again for every single word.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              caption: "no 'p' anywhere - all 16 starts fail",
            },
            {
              kind: "vars",
              items: [
                { name: "cells tried", value: "16" },
                { name: "'p' found", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Word 'eat': e(1,3) → a(1,2) → t(1,1)",
          body:
            "Third word. The scan reaches (1,3): `'e' = word[0]`, then (1,2) `'a' = word[1]`, then (1,1) `'t' = word[2]` - a full match, so 'eat' is added.\n\n(1,1) was already used by 'oath', but `used` was reset after that word, so it is free again.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "1,3": "found", "1,2": "found", "1,1": "found" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "hash",
              label: "matches",
              entries: [
                { key: "e", value: "(1,3)", state: "found" },
                { key: "a", value: "(1,2)", state: "found" },
                { key: "t", value: "(1,1)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Word 'rain': r has no 'a' neighbour",
          body:
            "Fourth word. Start at r(2,3). The neighbours are computed first: (1,3) `'e'`, (3,3) `'v'`, (2,2) `'k'` - none equals `word[1] = 'a'`, so every branch dies and 'rain' is not found.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "2,3": "visited", "1,3": "compare", "3,3": "compare", "2,2": "compare" },
            },
            {
              kind: "hash",
              label: "neighbours of (2,3)",
              entries: [
                { key: "(1,3)", value: "'e' ≠ 'a'", state: "muted" },
                { key: "(3,3)", value: "'v' ≠ 'a'", state: "muted" },
                { key: "(2,2)", value: "'k' ≠ 'a'", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return both matches",
          body:
            "All four words have been tried and two were found. The price was four independent searches over the same 16 cells.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["oath", "eat"]',
              sub: 'the example prints ["eat", "oath"] - any order is accepted',
            },
          ],
        },
      ],
    },
    {
      id: "prefix-set",
      name: "Prefix set + DFS",
      tagline: "One shared set of every prefix: build a path string and stop the moment it stops being a prefix of some word.",
      time: "O(m · n · 3ᴸ) worst case",
      space: "O(total prefix length)",
      pseudocode: [
        "wordset = set(words)",
        "prefixes = {w[:k] for w in words for k in range(len(w) + 1)}",
        "found = set()",
        "def dfs(i, j, path):",
        "    if (i, j) off board or board[i][j] == '#': return",
        "    path += board[i][j]",
        "    if path not in prefixes: return",
        "    if path in wordset: found.add(path)",
        "    saved = board[i][j]",
        "    board[i][j] = '#'",
        "    for (di, dj) in 4 directions: dfs(i + di, j + dj, path)",
        "    board[i][j] = saved",
        "for each cell (i, j): dfs(i, j, '')",
        "return list(found)",
      ],
      code: `def find_words(board, words):
    wordset = set(words)
    prefixes = {w[:k] for w in words for k in range(len(w) + 1)}
    found = set()
    rows, cols = len(board), len(board[0])

    def dfs(i, j, path):
        if i < 0 or i >= rows or j < 0 or j >= cols or board[i][j] == '#':
            return
        path += board[i][j]
        if path not in prefixes:
            return
        if path in wordset:
            found.add(path)
        saved = board[i][j]
        board[i][j] = '#'
        for di, dj in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            dfs(i + di, j + dj, path)
        board[i][j] = saved

    for i in range(rows):
        for j in range(cols):
            dfs(i, j, "")
    return list(found)`,
      steps: [
        {
          title: "Build one shared prefix set",
          body:
            "Every prefix of every word is stored once - the empty string and the full words included: `o, oa, oat, oath, p, pe, pea, e, ea, eat, r, ra, rai, rain`.\n\nA path like `'oaa'` is not in this set, which is exactly how the search will know it is hopeless.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "prefixes (grouped by first letter)",
              entries: [
                { key: "o", value: "o, oa, oat, oath" },
                { key: "p", value: "p, pe, pea" },
                { key: "e", value: "e, ea, eat" },
                { key: "r", value: "r, ra, rai, rain" },
              ],
            },
          ],
        },
        {
          title: "Start (0,0): path 'o' is a prefix",
          body:
            "The DFS carries the path string built so far. At (0,0) it becomes `'o'` - and `'o'` is in the set, so the branch continues.\n\nIf it were not, the call would return immediately.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,0": "active" } },
            { kind: "array", label: "path", chars: true, values: ["o"] },
            {
              kind: "hash",
              label: "membership check",
              entries: [
                { key: "path", value: "'o'" },
                { key: "in prefixes?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(0,1): path 'oa' is a prefix",
          body:
            "Extend to (0,1): `path = 'oa'`, also in the set. The branch is still alive, and (0,0) is marked `'#'` so it cannot be reused.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[0, 0, "#"]]),
              states: { "0,0": "visited", "0,1": "active" },
            },
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["o", "a"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "membership check",
              entries: [{ key: "'oa'", value: "in prefixes", state: "found" }],
            },
          ],
        },
        {
          title: "(0,2): path 'oaa' - prune",
          body:
            "From (0,1) the next candidate is (0,2) with another `'a'`: `path = 'oaa'`. Membership is computed: the set has `'oa'` and `'oat'`, but not `'oaa'` → return.\n\nOne failed lookup kills the whole subtree below (0,2) - no word starts with `'oaa'`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([
                [0, 0, "#"],
                [0, 1, "#"],
              ]),
              states: { "0,0": "visited", "0,1": "visited", "0,2": "compare" },
            },
            {
              kind: "hash",
              label: "membership check",
              entries: [
                { key: "'oaa'", value: "not in prefixes", state: "muted" },
                { key: "'oat'", value: "would be a prefix", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "verdict", value: "prune", state: "muted" }] },
          ],
        },
        {
          title: "(1,1): path 'oat' is a prefix",
          body:
            "The other neighbour of (0,1) is (1,1) `'t'`: `path = 'oat'`, which is in the set. The branch keeps going.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([
                [0, 0, "#"],
                [0, 1, "#"],
              ]),
              states: { "0,1": "visited", "1,1": "active" },
            },
            { kind: "array", label: "path", chars: true, values: ["o", "a", "t"] },
            {
              kind: "hash",
              label: "membership check",
              entries: [{ key: "'oat'", value: "in prefixes", state: "found" }],
            },
          ],
        },
        {
          title: "(2,1): path 'oath' is a word",
          body:
            "From (1,1) the neighbours (1,2) `'a'` and (1,0) `'e'` give `'oata'` and `'oate'` - neither is a prefix, so both return. Then down to (2,1) `'h'`: `path = 'oath'`. It is in the prefix set - and also in `wordset` - so `found.add('oath')` runs. Then the DFS keeps exploring neighbours and backtracks.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([
                [0, 0, "#"],
                [0, 1, "#"],
                [1, 1, "#"],
              ]),
              states: { "2,1": "found" },
            },
            {
              kind: "hash",
              label: "found",
              entries: [{ key: "oath", value: "✓", state: "found" }],
            },
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["o", "a", "t", "h"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Fresh start (0,1): path 'a' - prune",
          body:
            "Every cell is still a start. At (0,1), `path = 'a'` - and no word starts with `'a'`, so `'a'` is not in the set → return after one lookup.\n\nThe brute force would have scanned all four words from this cell.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,1": "compare" } },
            {
              kind: "hash",
              label: "membership check",
              entries: [{ key: "'a'", value: "not in prefixes", state: "muted" }],
            },
          ],
        },
        {
          title: "(1,3) → (1,2) → (1,1): 'eat' found",
          body:
            "The start `'e'` at (1,3) survives: `'e'` → `'ea'` → `'eat'`. The last path is in `wordset`, so it is recorded.\n\nEvery other start died on its first or second character.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: board,
              states: { "1,3": "found", "1,2": "found", "1,1": "found" },
            },
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "oath", value: "✓" },
                { key: "eat", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return both matches",
          body:
            "Pruning on prefixes already helps a lot, but every membership test still slices and compares a string of up to `L` characters. The trie removes that cost.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["oath", "eat"]',
              sub: "same matches as the brute force, far fewer dead branches",
            },
          ],
        },
      ],
    },
    {
      id: "trie-backtracking",
      name: "Trie + backtracking",
      tagline: "Put every word in one trie so a single walk of the board prunes impossible paths at the first bad character.",
      time: "O(m · n · 3^h)",
      space: "O(T) trie nodes",
      pseudocode: [
        "root = {}",
        "for word in words:",
        "    node = root",
        "    for ch in word:",
        "        node = node.setdefault(ch, {})",
        "    node['#'] = word",
        "found = set()",
        "def dfs(i, j, node):",
        "    if (i, j) off board or board[i][j] == '#': return",
        "    ch = board[i][j]",
        "    if ch not in node: return",
        "    child = node[ch]",
        "    if '#' in child: found.add(child['#'])",
        "    board[i][j] = '#'",
        "    for (di, dj) in 4 directions:",
        "        dfs(i + di, j + dj, child)",
        "    board[i][j] = ch",
        "for each cell (i, j):",
        "    dfs(i, j, root)",
        "return list(found)",
      ],
      code: `def find_words(board, words):
    root = {}
    for word in words:
        node = root
        for ch in word:
            node = node.setdefault(ch, {})
        node['#'] = word

    rows, cols = len(board), len(board[0])
    found = set()

    def dfs(i, j, node):
        if i < 0 or i >= rows or j < 0 or j >= cols or board[i][j] == '#':
            return
        ch = board[i][j]
        if ch not in node:
            return
        child = node[ch]
        if '#' in child:
            found.add(child['#'])
        board[i][j] = '#'
        for di, dj in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            dfs(i + di, j + dj, child)
        board[i][j] = ch

    for i in range(rows):
        for j in range(cols):
            dfs(i, j, root)
    return list(found)`,
      steps: [
        {
          title: "Insert 'oath' into the trie",
          body:
            "A trie is a tree of dictionaries: each character is an edge, and words with a shared prefix share nodes. Inserting `'oath'` creates `root['o']['a']['t']['h']` and marks the last node with `'#'`, whose value is the whole word.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "root children",
              entries: [{ key: "o", value: "new node → a → t → h", state: "new" }],
            },
            { kind: "vars", items: [{ name: "h node['#']", value: "'oath'", state: "found" }] },
          ],
        },
        {
          title: "All four words inserted",
          body:
            "After every insertion the root has four children - one per first letter: `o`, `p`, `e`, `r`. Inside each branch the words share their prefix nodes.\n\nFrom now on one walk of the board can serve all four words.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "root",
              entries: [
                { key: "o", value: "a → t → h  (# = oath)" },
                { key: "p", value: "e → a  (# = pea)" },
                { key: "e", value: "a → t  (# = eat)" },
                { key: "r", value: "a → i → n  (# = rain)" },
              ],
            },
            { kind: "hash", label: "found", entries: [], emptyHint: "nothing matched yet" },
          ],
        },
        {
          title: "Start (0,0): 'o' is a root child",
          body:
            "Every cell is a start, but the trie rejects most of them instantly. At (0,0): `ch = 'o'` and the root has children `{o, p, e, r}`, so `'o' in node` is true → `child = node['o']` and the DFS descends.\n\nThe cell is marked `'#'` before recursing, so one path cannot reuse it.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[0, 0, "#"]]),
              states: { "0,0": "visited" },
            },
            {
              kind: "hash",
              label: "root children",
              entries: [
                { key: "o", value: "→ a", state: "found" },
                { key: "p", value: "→ e", state: "muted" },
                { key: "e", value: "→ a", state: "muted" },
                { key: "r", value: "→ a", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0, root)", args: "'o' in root", state: "active" }],
            },
          ],
        },
        {
          title: "(0,1): o-node has 'a' → descend",
          body:
            "`ch = 'a'`. The o-node's only child is `'a'`, so the lookup succeeds and `child` becomes the `oa` node.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([[0, 0, "#"]]),
              states: { "0,0": "visited", "0,1": "active" },
            },
            { kind: "array", label: "path", chars: true, values: ["o", "a"] },
            {
              kind: "hash",
              label: "children of o-node",
              entries: [{ key: "a", value: "→ t", state: "found" }],
            },
          ],
        },
        {
          title: "(0,2): 'a' not in oa-node → prune",
          body:
            "`ch = 'a'`, but the children of the `oa` node are just `{t}`. The check `ch not in node` is true → return immediately.\n\nNo word contains `'oaa'`, and the trie knows it in one dictionary lookup - no string comparison at all.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([
                [0, 0, "#"],
                [0, 1, "#"],
              ]),
              states: { "0,1": "visited", "0,2": "compare" },
            },
            {
              kind: "hash",
              label: "children of oa-node",
              entries: [{ key: "t", value: "→ h" }],
            },
            { kind: "vars", items: [{ name: "'a' in {t}?", value: "no → return", state: "muted" }] },
          ],
        },
        {
          title: "(1,1): oa-node has 't' → descend",
          body:
            "The other neighbour of (0,1) is `'t'` at (1,1). It is the only child of the `oa` node, so the path becomes `oat` and the call continues on the `oat` node.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([
                [0, 0, "#"],
                [0, 1, "#"],
                [1, 1, "#"],
              ]),
              states: { "1,1": "active" },
            },
            { kind: "array", label: "path", chars: true, values: ["o", "a", "t"] },
            {
              kind: "hash",
              label: "children of oat-node",
              entries: [{ key: "h", value: "'#' = oath", state: "found" }],
            },
          ],
        },
        {
          title: "(2,1): 'h' ends the word 'oath'",
          body:
            "Right (1,2) and left (1,0) are not children of the `oat` node, so both return. Down at (2,1): `ch = 'h'` is a child, and `child` is the final node - it contains `'#'` whose value is `'oath'`. Record it: `found.add('oath')`.\n\nThe same node could be shared by several words, which is why `'#'` stores the whole word.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([
                [0, 0, "#"],
                [0, 1, "#"],
                [1, 1, "#"],
              ]),
              states: { "2,1": "found" },
            },
            {
              kind: "hash",
              label: "found",
              entries: [{ key: "oath", value: "✓", state: "new" }],
            },
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["o", "a", "t", "h"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Start (0,1): 'a' not in root → prune",
          body:
            "Back to the outer scan. At (0,1): `'a'` is not a child of the root `{o, p, e, r}` → return.\n\nCompare that with the brute force, which would launch a full DFS for every word from this cell.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "board", rows: board, states: { "0,1": "compare" } },
            {
              kind: "hash",
              label: "root children",
              entries: [
                { key: "o", value: "→ a", state: "muted" },
                { key: "p", value: "→ e", state: "muted" },
                { key: "e", value: "→ a", state: "muted" },
                { key: "r", value: "→ a", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "'a' in root?", value: "no → return", state: "muted" }] },
          ],
        },
        {
          title: "(1,3) 'e' then (1,2) 'a'",
          body:
            "The scan reaches `'e'` at (1,3) - a root child. Its node has child `'a'`, and (1,2) holds `'a'`, so the path `ea` is built.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([
                [1, 3, "#"],
                [1, 2, "#"],
              ]),
              states: { "1,3": "visited", "1,2": "active" },
            },
            { kind: "array", label: "path", chars: true, values: ["e", "a"] },
            {
              kind: "hash",
              label: "children of ea-node",
              entries: [{ key: "t", value: "'#' = eat", state: "found" }],
            },
          ],
        },
        {
          title: "(1,1) 't' → found 'eat'",
          body:
            "From (1,2), (1,1) holds `'t'`, the last child of the `ea` node. That node has `'#' = 'eat'`, so the second word is added.\n\nThe final set is `{'oath', 'eat'}` - two words from one board walk.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: marked([
                [1, 3, "#"],
                [1, 2, "#"],
              ]),
              states: { "1,1": "found" },
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "oath", value: "✓" },
                { key: "eat", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return both matches",
          body:
            "Every cell is entered once per surviving trie path, and each step is a single dictionary lookup - the trie is why this is the expected interview solution.",
          pseudoLine: 20,
          codeLine: 29,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["oath", "eat"]',
              sub: "one shared trie walk · any order accepted",
            },
          ],
        },
      ],
    },
  ],
};
