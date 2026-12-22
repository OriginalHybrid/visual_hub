import type { Lesson } from "../../lib/types";

export const longestWordInDictionary: Lesson = {
  question: 720,
  statement:
    "Given an array of strings `words`, return the longest word that can be built one character at a time by other words in `words`. Every prefix of the answer must itself be a word in the list. If several words qualify, return the lexicographically smallest; if none qualify, return an empty string.",
  example: {
    input: 'words = ["w","wo","wor","word","world"]',
    output: '"world"',
    explanation: '"world" is built as w → wo → wor → word → world, and every one of those prefixes is itself in words.',
  },
  tags: ["Array", "Hash Table", "String", "Trie", "Sorting"],
  approaches: [
    {
      id: "prefix-check",
      name: "Check every prefix",
      tagline: "Sort longest first, then accept the first word whose every prefix is in a set.",
      time: "O(n log n + n·L²)",
      space: "O(n·L)",
      pseudocode: [
        "word_set = set(words)",
        "sort words by (-length, word)",
        "for word in sorted words:",
        "    ok = True",
        "    for i in 1..len(word)-1:",
        "        if word[:i] not in word_set: ok = False, break",
        "    if ok: return word",
        'return ""',
      ],
      code: `def longest_word(words):
    word_set = set(words)
    for word in sorted(words, key=lambda w: (-len(w), w)):
        ok = True
        for i in range(1, len(word)):
            if word[:i] not in word_set:
                ok = False
                break
        if ok:
            return word
    return ""`,
      steps: [
        {
          title: "Put every word in a set",
          body:
            "A word can be built one character at a time exactly when **all of its proper prefixes** are also in `words`. Membership questions are the whole problem, so first store every word in a hash set for O(1) lookups.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "words", values: ["w", "wo", "wor", "word", "world"] },
            {
              kind: "hash",
              label: "word_set",
              entries: [
                { key: "w", value: "✓" },
                { key: "wo", value: "✓" },
                { key: "wor", value: "✓" },
                { key: "word", value: "✓" },
                { key: "world", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Try the longest words first",
          body:
            "Sort by decreasing length, breaking ties alphabetically. The first buildable word we meet is then automatically the longest, and the smallest among equally long ones.\n\nSo `world` (length 5) is the first candidate.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: ["world", "word", "wor", "wo", "w"],
              states: { 0: "active" },
              pointers: [{ name: "candidate", index: 0 }],
              caption: "longest first, ties alphabetical",
            },
            { kind: "vars", items: [{ name: "tie-break", value: "alphabetical" }] },
          ],
        },
        {
          title: 'Check prefix "w"',
          body:
            'For `world` the required prefixes are `w`, `wo`, `wor` and `word` - the word itself is already in the set.\n\nFirst compute the slice `word[:1]`, then look it up: `"w"` is present.',
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word = world",
              chars: true,
              values: ["w", "o", "r", "l", "d"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "word[:1]", value: '"w"' }] },
            {
              kind: "hash",
              label: "word_set",
              entries: [
                { key: "w", value: "✓", state: "found" },
                { key: "wo", value: "✓" },
                { key: "wor", value: "✓" },
                { key: "word", value: "✓" },
                { key: "world", value: "✓" },
              ],
            },
          ],
        },
        {
          title: 'Check "wo" and "wor"',
          body:
            '`word[:2] = "wo"` and `word[:3] = "wor"` - both are in the set, so the candidate survives two more rounds.',
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word = world",
              chars: true,
              values: ["w", "o", "r", "l", "d"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "word[:2], word[:3]", value: '"wo", "wor"' }] },
            {
              kind: "hash",
              label: "word_set",
              entries: [
                { key: "w", value: "✓", state: "found" },
                { key: "wo", value: "✓", state: "found" },
                { key: "wor", value: "✓", state: "found" },
                { key: "word", value: "✓" },
                { key: "world", value: "✓" },
              ],
            },
          ],
        },
        {
          title: 'Check "word" → ok stays True',
          body:
            'The last prefix is `word[:4] = "word"` - present as well. The loop finishes without ever setting `ok = False`.',
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word = world",
              chars: true,
              values: ["w", "o", "r", "l", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              window: { from: 0, to: 3 },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "word[:4]", value: '"word"' }, { name: "ok", value: "True", state: "found" }] },
            {
              kind: "hash",
              label: "word_set",
              entries: [
                { key: "w", value: "✓", state: "found" },
                { key: "wo", value: "✓", state: "found" },
                { key: "wor", value: "✓", state: "found" },
                { key: "word", value: "✓", state: "found" },
                { key: "world", value: "✓" },
              ],
            },
          ],
        },
        {
          title: 'Return "world"',
          body:
            '`ok` is still True, so `world` is buildable and we return it immediately.\n\nIf any prefix had been missing, `break` would skip this word and the next candidate would be tried. Each word checks up to L prefixes, and each slice costs O(L) - that is the O(n·L²).',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: ["world", "word", "wor", "wo", "w"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "return", value: '"world"', sub: "longest buildable word" },
          ],
        },
      ],
    },
    {
      id: "sorted-incremental",
      name: "Sorted + growing set",
      tagline: "Walk words shortest first; a word is buildable when its parent is already built.",
      time: "O(n log n + n·L)",
      space: "O(n·L)",
      pseudocode: [
        "built = set()",
        'best = ""',
        "for word in sorted(words):",
        "    if len(word) == 1 or word[:-1] in built:",
        "        built.add(word)",
        "        if len(word) > len(best):",
        "            best = word",
        "return best",
      ],
      code: `def longest_word(words):
    built = set()
    best = ""
    for word in sorted(words):
        if len(word) == 1 or word[:-1] in built:
            built.add(word)
            if len(word) > len(best):
                best = word
    return best`,
      steps: [
        {
          title: "Start empty",
          body:
            "Flip the question: instead of testing a word against all prefixes, grow a set of words that are known to be buildable. A word qualifies exactly when its **parent** - the word without its last letter - is already in that set.\n\n`built` starts empty and `best` is the empty string.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted words",
              values: ["w", "wo", "wor", "word", "world"],
              caption: "shortest first",
            },
            { kind: "hash", label: "built", entries: [], emptyHint: "nothing built yet" },
            { kind: "vars", items: [{ name: "best", value: '""' }] },
          ],
        },
        {
          title: 'word "w": len 1 → base case',
          body:
            'Compute `len("w") = 1`. There is no parent to look up - a single letter is always buildable - so `w` is added and `best` becomes `w`.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted words",
              values: ["w", "wo", "wor", "word", "world"],
              states: { 0: "active" },
              pointers: [{ name: "word", index: 0 }],
            },
            { kind: "vars", items: [{ name: 'len("w")', value: "1" }, { name: "check", value: "len == 1 → base case" }] },
            { kind: "hash", label: "built", entries: [{ key: "w", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: '"w"', state: "found" }] },
          ],
        },
        {
          title: 'word "wo": compute parent',
          body:
            'Before extending anything, slice off the last letter: `"wo"[:-1] = "w"`. That is the one prefix `wo` depends on.\n\nNow we have something concrete to look up in `built`.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted words",
              values: ["w", "wo", "wor", "word", "world"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "word", index: 1 }],
            },
            { kind: "vars", items: [{ name: 'parent = "wo"[:-1]', value: '"w"' }] },
            { kind: "hash", label: "built", entries: [{ key: "w", value: "✓", state: "active" }] },
          ],
        },
        {
          title: '"w" is built → extend to "wo"',
          body:
            'The lookup succeeds: `w` is in `built`. So add `wo`, and since `len("wo") = 2 > len("w") = 1`, update `best` to `wo`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted words",
              values: ["w", "wo", "wor", "word", "world"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "word", index: 1 }],
            },
            { kind: "hash", label: "built", entries: [{ key: "w", value: "✓", state: "found" }, { key: "wo", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: '"wo"', state: "found" }] },
          ],
        },
        {
          title: 'Chain continues: "wor", "word"',
          body:
            '`"wor"` finds its parent `"wo"`, and `"word"` finds `"wor"` - each word was added before it is needed, because we sorted shortest first.\n\n`best` grows to `"word"` (length 4).',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted words",
              values: ["w", "wo", "wor", "word", "world"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "word", index: 3 }],
            },
            {
              kind: "hash",
              label: "built",
              entries: [
                { key: "w", value: "✓" },
                { key: "wo", value: "✓" },
                { key: "wor", value: "✓", state: "found" },
                { key: "word", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: '"word"', state: "found" }] },
          ],
        },
        {
          title: 'word "world": parent "word" is built',
          body:
            'Last word: `"world"[:-1] = "word"`, which is already in `built`. Add `world` and update `best` to `"world"` (length 5).',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted words",
              values: ["w", "wo", "wor", "word", "world"],
              states: { 4: "active" },
              pointers: [{ name: "word", index: 4 }],
            },
            {
              kind: "hash",
              label: "built",
              entries: [
                { key: "w", value: "✓" },
                { key: "wo", value: "✓" },
                { key: "wor", value: "✓" },
                { key: "word", value: "✓", state: "found" },
                { key: "world", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: '"world"', state: "found" }] },
          ],
        },
        {
          title: "Return best",
          body:
            'The loop ends and `best = "world"` is returned.\n\nWhy is the tie-break correct for free? Words are visited in sorted order and `best` only changes on a **strictly** longer word - so among equal lengths the alphabetically first one is kept.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "built (final)",
              entries: [
                { key: "w", value: "✓" },
                { key: "wo", value: "✓" },
                { key: "wor", value: "✓" },
                { key: "word", value: "✓" },
                { key: "world", value: "✓", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '"world"', sub: "O(n log n + n·L) time · O(n·L) space" },
          ],
        },
      ],
    },
    {
      id: "trie-dfs",
      name: "Trie + DFS",
      tagline: "Store all words in a trie, then walk only the paths where every node is a word end.",
      time: "O(total length)",
      space: "O(total length)",
      pseudocode: [
        "root = {}",
        "for word in words:",
        "    node = root",
        "    for ch in word:",
        '        node = node.setdefault(ch, {})   # create child if missing',
        '    node["#"] = True                    # mark a word end',
        'best = ""',
        'stack = [("", root)]',
        "while stack:",
        "    prefix, node = stack.pop()",
        "    for ch in sorted(children of node):",
        '        if ch is a letter and node[ch] is a word end:',
        "            word = prefix + ch",
        "            keep the longer (or smaller) word in best",
        "            stack.append((word, node[ch]))",
        "return best",
      ],
      code: `def longest_word(words):
    root = {}
    for word in words:
        node = root
        for ch in word:
            node = node.setdefault(ch, {})
        node["#"] = True

    best = ""
    stack = [("", root)]
    while stack:
        prefix, node = stack.pop()
        for ch in sorted(node):
            if ch != "#" and "#" in node[ch]:
                word = prefix + ch
                if len(word) > len(best) or (len(word) == len(best) and word < best):
                    best = word
                stack.append((word, node[ch]))
    return best`,
      steps: [
        {
          title: 'Insert "w" into the trie',
          body:
            'A trie stores words as a tree of characters. Inserting `"w"` creates one node under the root, and `"#"` marks it as the end of a real word.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["w", "wo", "wor", "word", "world"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "trie paths (node → marker)",
              entries: [{ key: "w", value: "# word end", state: "new" }],
            },
          ],
        },
        {
          title: "Insert the remaining words",
          body:
            'Each word extends the previous one by a single letter, so the trie becomes one chain: `w → wo → wor → word → world`. Every node gets `"#"` because every prefix is itself a word in the list.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["w", "wo", "wor", "word", "world"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "hash",
              label: "trie paths (node → marker)",
              entries: [
                { key: "w", value: "# word end" },
                { key: "wo", value: "# word end" },
                { key: "wor", value: "# word end" },
                { key: "word", value: "# word end" },
                { key: "world", value: "# word end", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Start DFS: stack = [("", root)]',
          body:
            'Now walk the trie. The stack holds `(prefix, node)` pairs; starting from the root with an empty prefix, we only ever descend into children that are word ends - so an abandoned branch can never become an answer.\n\n`best` starts as the empty string.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: '("", root)' }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: '""' }] },
          ],
        },
        {
          title: 'Child "w" is a word end',
          body:
            'Pop `("", root)`. Its children are `#` (skipped - not a letter) and `w`. Since `w` is a word end, compute `"" + "w" = "w"`, update `best`, and push the child.\n\nThe stack is LIFO, so the most recently pushed word is explored next.',
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "trie", entries: [{ key: "w", value: "# word end", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: '""' },
                { name: "ch", value: '"w"' },
                { name: "word", value: '"w"' },
                { name: "best", value: '"w"', state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: '("w", node_w)' }], topLabel: "top" },
          ],
        },
        {
          title: 'Child "o" → word "wo"',
          body:
            'Pop `("w", node_w)`: its only letter child is `o`, which is a word end. `"w" + "o" = "wo"` is longer than `best`, so `best = "wo"` and the child is pushed.',
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "w", value: "# word end" },
                { key: "wo", value: "# word end", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: '"w"' },
                { name: "ch", value: '"o"' },
                { name: "word", value: '"wo"' },
                { name: "best", value: '"wo"', state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: '("wo", node_wo)' }], topLabel: "top" },
          ],
        },
        {
          title: 'Keep going: "wor", "word"',
          body:
            "Every pop finds exactly one letter child that is a word end, so the chain keeps extending and `best` keeps growing: `wor`, then `word`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "wor", value: "# word end" },
                { key: "word", value: "# word end", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: '"wor"' },
                { name: "ch", value: '"d"' },
                { name: "best", value: '"word"', state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: '("word", node_word)' }], topLabel: "top" },
          ],
        },
        {
          title: 'Last extension: "world"',
          body:
            'Pop `("word", node_word)`: child `d` is a word end, so `"word" + "d" = "world"`. It is longer than `best`, so `best = "world"`.\n\nThe comparison also checks `word < best` on equal lengths, which keeps the alphabetically smallest of the longest words.',
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "trie",
              entries: [{ key: "world", value: "# word end", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: '"word"' },
                { name: "ch", value: '"d"' },
                { name: "best", value: '"world"', state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: '("world", node_world)' }], topLabel: "top" },
          ],
        },
        {
          title: "Stack empties → return best",
          body:
            'Pop `("world", node_world)`: its only child is `#`, so nothing is pushed. The stack is now empty and the walk is over - `best = "world"` is the answer.\n\nEach trie node is visited once, so the total work is proportional to the total length of all words.',
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "w", value: "# word end" },
                { key: "wo", value: "# word end" },
                { key: "wor", value: "# word end" },
                { key: "word", value: "# word end" },
                { key: "world", value: "# word end", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '"world"', sub: "O(total length) time · O(total length) space" },
          ],
        },
      ],
    },
  ],
};
