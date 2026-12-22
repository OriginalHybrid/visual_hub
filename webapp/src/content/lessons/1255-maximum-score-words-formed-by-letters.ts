import type { Lesson } from "../../lib/types";

export const maximumScoreWordsFormedByLetters: Lesson = {
  question: 1255,
  statement:
    "Given a list of `words`, a list of single `letters` (possibly repeating) and the `score` of every character `a`-`z`, return the maximum score of any valid set of words formed from the letters. Each letter may be used only as often as it appears in `letters`, each word at most once, and it is not necessary to use every letter.",
  example: {
    input:
      'words = ["dog","cat","dad","good"], letters = ["a","a","c","d","d","d","g","o","o"], score = [1,0,9,5,0,0,3,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0]',
    output: "23",
    explanation:
      '"dad" scores 5 + 1 + 5 = 11 and "good" scores 3 + 2 + 2 + 5 = 12, so the set {dad, good} is worth 23. "cat" can never be formed: there is no t tile.',
  },
  tags: ["Array", "String", "Backtracking", "Bit Manipulation"],
  approaches: [
    {
      id: "all-subsets",
      name: "All subsets",
      tagline: "Enumerate every subset of words, recount its letters, and keep the best score that fits the bank.",
      time: "O(2ⁿ · n · L)",
      space: "O(L)",
      pseudocode: [
        "letters_count = Counter(letters)",
        "word_scores = [score of each word]",
        "best = 0",
        "for mask in range(1 << n):",
        "    used, total = Counter(), 0",
        "    for i, word in enumerate(words):",
        "        if mask >> i & 1:",
        "            used += Counter(word)",
        "            total += word_scores[i]",
        "    if all(used[ch] <= letters_count[ch] for ch in used):",
        "        best = max(best, total)",
        "return best",
      ],
      code: `from collections import Counter

def max_score_words(words, letters, score):
    letters_count = Counter(letters)
    word_scores = [sum(score[ord(ch) - 97] for ch in w) for w in words]
    best = 0
    for mask in range(1 << len(words)):
        used, total = Counter(), 0
        for i, word in enumerate(words):
            if mask >> i & 1:
                used += Counter(word)
                total += word_scores[i]
        if all(used[ch] <= letters_count[ch] for ch in used):
            best = max(best, total)
    return best`,
      steps: [
        {
          title: "The letter bank",
          body:
            "`letters` is a multiset - the same letter can appear many times - so first count how many copies of each we own: `a×2, c×1, d×3, g×1, o×2`.\n\nEvery later check is just a comparison against these counts.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "letters_count",
              entries: [
                { key: "a", value: "2" },
                { key: "c", value: "1" },
                { key: "d", value: "3" },
                { key: "g", value: "1" },
                { key: "o", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Price every word",
          body:
            "A word is worth the sum of its letters' scores, looked up with `score[ord(ch) - 97]`.\n\n`dog = 5+2+3 = 10`, `cat = 9+1+0 = 10`, `dad = 5+1+5 = 11`, `good = 3+2+2+5 = 12`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "words", values: ["dog", "cat", "dad", "good"] },
            {
              kind: "hash",
              label: "word_scores",
              entries: [
                { key: "dog", value: "10" },
                { key: "cat", value: "10" },
                { key: "dad", value: "11" },
                { key: "good", value: "12" },
              ],
            },
            { kind: "calc", label: "good", left: "3+2+2", op: "+", right: "5", result: "12" },
          ],
        },
        {
          title: "mask 0001: gather dog",
          body:
            "`mask = 1` has only bit 0 set, so the subset is `{dog}`. Accumulate its letters - `d×1, o×1, g×1` - and its score 10.\n\nNothing is compared yet: first build the demand.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "dad", "good"],
              states: { 0: "active" },
              caption: "bit 0 is set",
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "d", value: "1" },
                { key: "o", value: "1" },
                { key: "g", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0001" },
                { name: "total", value: "10" },
              ],
            },
          ],
        },
        {
          title: "dog fits → best = 10",
          body:
            "Now compare every used letter with the bank: `d: 1 ≤ 3`, `o: 1 ≤ 2`, `g: 1 ≤ 1`. All covered, so the subset is valid and `best = max(0, 10) = 10`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "bank vs used",
              entries: [
                { key: "d", value: "1 ≤ 3 ✓", state: "found" },
                { key: "g", value: "1 ≤ 1 ✓", state: "found" },
                { key: "o", value: "1 ≤ 2 ✓", state: "found" },
                { key: "a", value: "2", state: "muted" },
                { key: "c", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "mask 0010: gather cat",
          body:
            "`mask = 2` selects `{cat}`: `c×1, a×1, t×1`, total 10.\n\nSame routine - build the demand first.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "dad", "good"],
              states: { 1: "active" },
              caption: "bit 1 is set",
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "c", value: "1" },
                { key: "a", value: "1" },
                { key: "t", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0010" },
                { name: "total", value: "10" },
              ],
            },
          ],
        },
        {
          title: "cat needs a t → reject",
          body:
            "Compare with the bank: `c` and `a` are covered, but `t` needs 1 and we own 0. The subset is invalid, so `best` stays 10.\n\nThe t row is the whole story of this mask.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "bank vs used",
              entries: [
                { key: "c", value: "1 ≤ 1 ✓", state: "found" },
                { key: "a", value: "1 ≤ 2 ✓", state: "found" },
                { key: "t", value: "1 > 0 ✗", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "10", state: "muted" }] },
          ],
        },
        {
          title: "mask 0101: dog + dad",
          body:
            "`mask = 5` is `0101` - bits 0 and 2 - so `dad` is added on top of `dog`: `d×3, o×1, g×1, a×1`.\n\nTotal: `10 + 11 = 21`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "dad", "good"],
              states: { 0: "active", 2: "active" },
              caption: "bits 0 and 2 are set",
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "d", value: "3" },
                { key: "o", value: "1" },
                { key: "g", value: "1" },
                { key: "a", value: "1" },
              ],
            },
            { kind: "calc", label: "total", left: "10", op: "+", right: "11", result: "21" },
          ],
        },
        {
          title: "Fits → best = 21",
          body:
            "Every count fits: `d: 3 ≤ 3`, `a: 1 ≤ 2`, `g: 1 ≤ 1`, `o: 1 ≤ 2`. Valid - and 21 beats 10, so `best` grows.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "bank vs used",
              entries: [
                { key: "d", value: "3 ≤ 3 ✓", state: "found" },
                { key: "a", value: "1 ≤ 2 ✓", state: "found" },
                { key: "g", value: "1 ≤ 1 ✓", state: "found" },
                { key: "o", value: "1 ≤ 2 ✓", state: "found" },
                { key: "c", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "21", state: "found" }] },
          ],
        },
        {
          title: "mask 1100: dad + good",
          body:
            "`mask = 12` is `1100` - dad and good. Demand: `d×3, a×1, g×1, o×2`, total `11 + 12 = 23`.\n\nThe masks in between cannot beat 21: good alone is 12, and dog + good needs `g×2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "dad", "good"],
              states: { 2: "active", 3: "active" },
              caption: "bits 2 and 3 are set",
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "d", value: "3" },
                { key: "a", value: "1" },
                { key: "g", value: "1" },
                { key: "o", value: "2" },
              ],
            },
            { kind: "calc", label: "total", left: "11", op: "+", right: "12", result: "23" },
          ],
        },
        {
          title: "Fits → best = 23",
          body:
            "Compare again: `d: 3 ≤ 3`, `a: 1 ≤ 2`, `g: 1 ≤ 1`, `o: 2 ≤ 2`. All covered, so `best` becomes 23.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "bank vs used",
              entries: [
                { key: "d", value: "3 ≤ 3 ✓", state: "found" },
                { key: "a", value: "1 ≤ 2 ✓", state: "found" },
                { key: "g", value: "1 ≤ 1 ✓", state: "found" },
                { key: "o", value: "2 ≤ 2 ✓", state: "found" },
                { key: "c", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "23", state: "found" }] },
          ],
        },
        {
          title: "Return 23",
          body:
            "The remaining masks 13-15 ask for more letters than we own (`d×4`, `g×2`, or a missing `t`), so they are rejected as well. The loop ends and the best valid subset - dad + good - is worth 23.",
          pseudoLine: 12,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "With up to 14 words there are 2¹⁴ = 16,384 subsets, and each one is recounted from scratch. It is correct, but it repeats the same counting work again and again.",
          },
          visual: [
            { kind: "answer", label: "return", value: "23", sub: "dad + good" },
          ],
        },
      ],
    },
    {
      id: "subset-dfs",
      name: "Subset DFS",
      tagline: "Walk the words once, skip or take each one, and recurse only when the letter bank still covers it.",
      time: "O(n · 2ⁿ)",
      space: "O(n + L)",
      pseudocode: [
        "letter_count = Counter(letters)",
        "word_counts, word_scores = count and price every word",
        "best = 0",
        "def dfs(start, total):",
        "    best = max(best, total)",
        "    for i in range(start, len(words)):",
        "        if word_counts[i] fits in letter_count:",
        "            letter_count -= word_counts[i]",
        "            dfs(i + 1, total + word_scores[i])",
        "            letter_count += word_counts[i]",
        "dfs(0, 0)",
        "return best",
      ],
      code: `from collections import Counter

def max_score_words(words, letters, score):
    letter_count = Counter(letters)
    word_counts = [Counter(w) for w in words]
    word_scores = [sum(score[ord(ch) - 97] for ch in w) for w in words]
    best = 0

    def dfs(start, total):
        nonlocal best
        best = max(best, total)
        for i in range(start, len(words)):
            need = word_counts[i]
            if any(letter_count[ch] < need[ch] for ch in need):
                continue
            letter_count.subtract(need)
            dfs(i + 1, total + word_scores[i])
            letter_count.update(need)

    dfs(0, 0)
    return best`,
      steps: [
        {
          title: "The letter bank",
          body:
            "Same starting point as before: count the tiles we own. This bank is the only thing that decides whether a word may be taken.\n\n`a×2, c×1, d×3, g×1, o×2`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "letter_count",
              entries: [
                { key: "a", value: "2" },
                { key: "c", value: "1" },
                { key: "d", value: "3" },
                { key: "g", value: "1" },
                { key: "o", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Demand and price of each word",
          body:
            "Precompute each word's letter demand and score once, so the search never recounts a word.\n\n`dog` needs `d1 g1 o1` and is worth 10; `good` needs `g1 o2 d1` and is worth 12.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "word_counts",
              entries: [
                { key: "dog", value: "d1 g1 o1" },
                { key: "cat", value: "c1 a1 t1" },
                { key: "dad", value: "d2 a1" },
                { key: "good", value: "g1 o2 d1" },
              ],
            },
            {
              kind: "hash",
              label: "word_scores",
              entries: [
                { key: "dog", value: "10" },
                { key: "cat", value: "10" },
                { key: "dad", value: "11" },
                { key: "good", value: "12" },
              ],
            },
          ],
        },
        {
          title: "dfs(0, 0) starts",
          body:
            "The recursion carries two numbers: `start`, the first word it may still use, and `total`, the score collected so far. Before anything else it records the current total as a candidate answer.\n\nAt the root both are 0 and `best` is 0.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "start = 0, total = 0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Check dog against the bank",
          body:
            "The first candidate is `dog`: `d1 g1 o1`. Compare each letter with the bank - `d: 1 ≤ 3 ✓`, `g: 1 ≤ 1 ✓`, `o: 1 ≤ 2 ✓`.\n\nEvery letter is covered, so this word may be taken.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "dog vs bank",
              entries: [
                { key: "d", value: "1 ≤ 3 ✓", state: "found" },
                { key: "g", value: "1 ≤ 1 ✓", state: "found" },
                { key: "o", value: "1 ≤ 2 ✓", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "start = 0, total = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Take dog → dfs(1, 10)",
          body:
            "Pay the letters from the bank (`d2 g0 o1` left) and recurse with `total = 0 + 10 = 10`.\n\nThe new frame records `best = 10` immediately.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "letter_count (after paying)",
              entries: [
                { key: "a", value: "2" },
                { key: "c", value: "1" },
                { key: "d", value: "2" },
                { key: "g", value: "0", state: "muted" },
                { key: "o", value: "1" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start = 1, total = 10", state: "active" },
                { name: "dfs", args: "start = 0, total = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "cat needs a t → prune",
          body:
            "Inside `dfs(1, 10)` the next word is `cat`: `c1 a1 t1`. The bank has `t×0`, so the check fails and `continue` skips the whole branch - no recursion, no wasted subsets.\n\nThis is where the DFS beats recounting every subset.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "cat vs bank",
              entries: [
                { key: "c", value: "1 ≤ 1 ✓", state: "found" },
                { key: "a", value: "1 ≤ 2 ✓", state: "found" },
                { key: "t", value: "1 > 0 ✗", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start = 1, total = 10", state: "active" },
                { name: "dfs", args: "start = 0, total = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take dad → dfs(3, 21)",
          body:
            "`dad` needs `d2 a1`; the bank still has `d2 a1`, so it fits. Pay it and recurse: `total = 10 + 11 = 21`.\n\nThe bank is now `a1 c1 d0 g0 o1` and `best` jumps to 21.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "letter_count (after paying)",
              entries: [
                { key: "a", value: "1" },
                { key: "c", value: "1" },
                { key: "d", value: "0", state: "muted" },
                { key: "g", value: "0", state: "muted" },
                { key: "o", value: "1" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start = 3, total = 21", state: "active" },
                { name: "dfs", args: "start = 1, total = 10", state: "waiting" },
                { name: "dfs", args: "start = 0, total = 0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "total", left: "10", op: "+", right: "11", result: "21" },
          ],
        },
        {
          title: "good is blocked",
          body:
            "In `dfs(3, 21)` the only remaining word is `good`: `g1 o2 d1`. The bank has `g0, o1, d0` - all three are short, so the branch is pruned.\n\nThe frame has nothing left to try and returns.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "good vs bank",
              entries: [
                { key: "g", value: "1 > 0 ✗", state: "active" },
                { key: "o", value: "2 > 1 ✗", state: "active" },
                { key: "d", value: "1 > 0 ✗", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start = 3, total = 21", state: "returning" },
                { name: "dfs", args: "start = 1, total = 10", state: "waiting" },
                { name: "dfs", args: "start = 0, total = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: restore dad",
          body:
            "After the recursive call returns, the `+` half of the undo puts dad's letters back: the bank is `a2 c1 d2 g0 o1` again.\n\nThe loop then retries `good` - still blocked, because dog consumed the only g - and `dfs(1, 10)` returns.",
          pseudoLine: 10,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why the bank is restored",
            text: "The bank is shared by every branch. Subtracting on the way down and adding back on the way up means each path sees exactly the letters of the words it took.",
          },
          visual: [
            {
              kind: "hash",
              label: "letter_count (restored)",
              entries: [
                { key: "a", value: "2" },
                { key: "c", value: "1" },
                { key: "d", value: "2" },
                { key: "g", value: "0", state: "muted" },
                { key: "o", value: "1" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start = 1, total = 10", state: "active" },
                { name: "dfs", args: "start = 0, total = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "21" }] },
          ],
        },
        {
          title: "dad alone → dfs(3, 11)",
          body:
            "Back at the root, `dad` is tried without `dog`: the bank becomes `a1 c1 d1 g1 o2` and `total = 11`.\n\n`best` stays 21 - the new frame only records `max(21, 11)`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "letter_count (after paying)",
              entries: [
                { key: "a", value: "1" },
                { key: "c", value: "1" },
                { key: "d", value: "1" },
                { key: "g", value: "1" },
                { key: "o", value: "2" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start = 3, total = 11", state: "active" },
                { name: "dfs", args: "start = 0, total = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "21" }] },
          ],
        },
        {
          title: "good fits → 11 + 12 = 23",
          body:
            "This time `good` checks out: `g1 o2 d1` against `g1 o2 d1`. Pay it and recurse with `total = 11 + 12 = 23`.\n\nThe new frame raises `best` to 23 - better than the 21 from the dog branch.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "letter_count (after paying)",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "c", value: "1" },
                { key: "d", value: "0", state: "muted" },
                { key: "g", value: "0", state: "muted" },
                { key: "o", value: "0", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start = 4, total = 23", state: "active" },
                { name: "dfs", args: "start = 3, total = 11", state: "waiting" },
                { name: "dfs", args: "start = 0, total = 0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "total", left: "11", op: "+", right: "12", result: "23" },
          ],
        },
        {
          title: "Return 23",
          body:
            "Every branch has been explored or pruned, and no total ever exceeded 23. The recursion unwinds completely and `best` is returned.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [{ kind: "answer", label: "return", value: "23", sub: "dad + good" }],
        },
      ],
    },
    {
      id: "bounded-dfs",
      name: "DFS with score bound",
      tagline: "The same subset DFS, plus a suffix upper bound that cuts a branch the moment it cannot beat the best score.",
      time: "O(n · 2ⁿ) worst case",
      space: "O(n + L)",
      pseudocode: [
        "left = Counter(letters)",
        "counts = [Counter(w) for w in words]",
        "scores = [score of each word]",
        "rest[i] = scores[i] + rest[i + 1]",
        "best = 0",
        "def dfs(start, total):",
        "    best = max(best, total)",
        "    for i in range(start, len(words)):",
        "        if total + rest[i] <= best: break",
        "        if counts[i] fits in left:",
        "            left -= counts[i]",
        "            dfs(i + 1, total + scores[i])",
        "            left += counts[i]",
        "dfs(0, 0)",
        "return best",
      ],
      code: `from collections import Counter

def max_score_words(words, letters, score):
    left = Counter(letters)
    counts = [Counter(w) for w in words]
    scores = [sum(score[ord(ch) - 97] for ch in w) for w in words]
    rest = [sum(scores[i:]) for i in range(len(words) + 1)]
    best = 0

    def dfs(start, total):
        nonlocal best
        best = max(best, total)
        for i in range(start, len(words)):
            if total + rest[i] <= best:
                break
            if all(left[ch] >= counts[i][ch] for ch in counts[i]):
                left.subtract(counts[i])
                dfs(i + 1, total + scores[i])
                left.update(counts[i])

    dfs(0, 0)
    return best`,
      steps: [
        {
          title: "The letter bank",
          body:
            "Identical setup: the bank of tiles. Everything else in this approach is the DFS from before plus one extra number per position.\n\n`a×2, c×1, d×3, g×1, o×2`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "a", value: "2" },
                { key: "c", value: "1" },
                { key: "d", value: "3" },
                { key: "g", value: "1" },
                { key: "o", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Suffix bound: rest[i]",
          body:
            "`rest[i]` is the sum of the scores of words `i..n-1` - the most any continuation starting at `i` could ever add, even if every remaining word fit.\n\nScores are `[10, 10, 11, 12]`, so `rest = [43, 33, 23, 12]`. If `total + rest[i]` cannot beat `best`, no branch below `i` can either.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "scores", values: [10, 10, 11, 12], indexLabels: ["dog", "cat", "dad", "good"] },
            {
              kind: "hash",
              label: "rest",
              entries: [
                { key: "i=0", value: "43" },
                { key: "i=1", value: "33" },
                { key: "i=2", value: "23" },
                { key: "i=3", value: "12" },
              ],
            },
          ],
        },
        {
          title: "dfs(0, 0) starts",
          body:
            "The root frame with `start = 0, total = 0`. It records `best = 0`, then starts scanning the words.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "start = 0, total = 0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 0: 0 + 43 = 43 > best",
          body:
            "First compute the bound for `i = 0`: `total + rest[0] = 0 + 43 = 43`.\n\nSince 43 > 0 = `best`, this branch could still produce a better answer, so we keep going instead of breaking.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["dog", "cat", "dad", "good"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "total + rest[0]", left: "0", op: "+", right: "43", result: "43" },
            { kind: "vars", items: [{ name: "best", value: "0" }, { name: "decision", value: "43 > 0 → continue" }] },
          ],
        },
        {
          title: "Take dog → dfs(1, 10)",
          body:
            "`dog` fits the bank, so pay `d1 g1 o1` and recurse with `total = 10`. The new frame immediately sets `best = 10`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "left (after paying)",
              entries: [
                { key: "a", value: "2" },
                { key: "c", value: "1" },
                { key: "d", value: "2" },
                { key: "g", value: "0", state: "muted" },
                { key: "o", value: "1" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start = 1, total = 10", state: "active" },
                { name: "dfs", args: "start = 0, total = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "i = 1: bound passes, cat does not",
          body:
            "`10 + rest[1] = 10 + 33 = 43 > 10`, so the branch survives the bound. Then the letter check fails: `cat` needs `t1` and the bank has `t0`.\n\nThe word is skipped, and the loop moves to `i = 2`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "total + rest[1]", left: "10", op: "+", right: "33", result: "43" },
            {
              kind: "hash",
              label: "cat vs left",
              entries: [
                { key: "c", value: "1 ≤ 1 ✓", state: "found" },
                { key: "a", value: "1 ≤ 2 ✓", state: "found" },
                { key: "t", value: "1 > 0 ✗", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Take dad → dfs(3, 21)",
          body:
            "`10 + rest[2] = 33 > 10` as well, and `dad` needs `d2 a1` - exactly what is left after dog. Pay it and recurse: `total = 10 + 11 = 21`.\n\nThe new frame raises `best` to 21.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "left (after paying)",
              entries: [
                { key: "a", value: "1" },
                { key: "c", value: "1" },
                { key: "d", value: "0", state: "muted" },
                { key: "g", value: "0", state: "muted" },
                { key: "o", value: "1" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start = 3, total = 21", state: "active" },
                { name: "dfs", args: "start = 1, total = 10", state: "waiting" },
                { name: "dfs", args: "start = 0, total = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "21", state: "found" }] },
          ],
        },
        {
          title: "good is blocked here",
          body:
            "In `dfs(3, 21)`: the bound `21 + rest[3] = 21 + 12 = 33 > 21` passes, but `good` needs `g1 o2 d1` while the bank has `g0 o1 d0`.\n\nThe word is skipped, the loop ends, and the frame returns.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "total + rest[3]", left: "21", op: "+", right: "12", result: "33" },
            {
              kind: "hash",
              label: "good vs left",
              entries: [
                { key: "g", value: "1 > 0 ✗", state: "active" },
                { key: "o", value: "2 > 1 ✗", state: "active" },
                { key: "d", value: "1 > 0 ✗", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Back in dfs(1, 10): bound still passes",
          body:
            "After dad is undone, the next index is 3: `10 + rest[3] = 10 + 12 = 22 > 21 = best`, so no break yet. But `good` is still blocked by `g0`, so it is skipped and this frame returns too.\n\nDog's letters are then restored.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "total + rest[3]", left: "10", op: "+", right: "12", result: "22" },
            {
              kind: "hash",
              label: "good vs left",
              entries: [
                { key: "g", value: "1 > 0 ✗", state: "active" },
                { key: "o", value: "2 > 1 ✗", state: "active" },
                { key: "d", value: "1 > 0 ✗", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "21" }] },
          ],
        },
        {
          title: "dad alone → dfs(3, 11)",
          body:
            "Back at the root: `0 + rest[2] = 23 > 21`, so the branch is worth exploring. `dad` fits the full bank, so pay it and recurse with `total = 11`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "left (after paying)",
              entries: [
                { key: "a", value: "1" },
                { key: "c", value: "1" },
                { key: "d", value: "1" },
                { key: "g", value: "1" },
                { key: "o", value: "2" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start = 3, total = 11", state: "active" },
                { name: "dfs", args: "start = 0, total = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "good fits → dfs(4, 23)",
          body:
            "In `dfs(3, 11)`: `11 + rest[3] = 11 + 12 = 23 > 21`, and this time `good` fits (`g1 o2 d1`). Recurse with `total = 11 + 12 = 23`.\n\nThe new frame sets `best = 23` - now the bound has a real target.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start = 4, total = 23", state: "active" },
                { name: "dfs", args: "start = 3, total = 11", state: "waiting" },
                { name: "dfs", args: "start = 0, total = 0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "total", left: "11", op: "+", right: "12", result: "23" },
            { kind: "vars", items: [{ name: "best", value: "23", state: "found" }] },
          ],
        },
        {
          title: "The bound finally prunes",
          body:
            "Unwinding to the root, the last index is 3: `0 + rest[3] = 0 + 12 = 12 ≤ 23 = best`. Because `rest` only shrinks as `i` grows, every later index is also hopeless - so the loop `break`s instead of trying `good`.\n\n`best = 23` is returned.",
          pseudoLine: 9,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why the bound is safe",
            text: "rest[i] assumes every remaining word can be taken - an overestimate, never an underestimate. If even that cannot beat best, no real branch below i can.",
          },
          visual: [
            { kind: "calc", label: "total + rest[3]", left: "0", op: "+", right: "12", result: "12", verdict: "too-small", verdictText: "12 ≤ best 23 → break" },
            { kind: "answer", label: "return", value: "23", sub: "dad + good · pruned early" },
          ],
        },
      ],
    },
  ],
};
