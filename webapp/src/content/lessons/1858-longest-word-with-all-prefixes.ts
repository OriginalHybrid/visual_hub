import type { Lesson } from "../../lib/types";

export const longestWordWithAllPrefixes: Lesson = {
  question: 1858,
  statement:
    "Given an array of strings `words`, find the longest string in `words` such that every prefix of it is also in `words`. If several strings share the maximum length, return the lexicographically smallest one; if no string qualifies, return an empty string.",
  example: {
    input: 'words = ["a", "banana", "app", "appl", "ap", "apply", "apple"]',
    output: '"apple"',
    explanation:
      "Both `apple` and `apply` have all of their prefixes in `words`, but `apple` is lexicographically smaller.",
  },
  tags: ["String", "Trie", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every word, check every prefix with a linear scan of the list.",
      time: "O(n² · L²)",
      space: "O(1) extra",
      pseudocode: [
        'best = ""',
        "for word in words:",
        "    ok = True",
        "    for i in 1..len(word):",
        "        if word[:i] not in words:      # linear scan",
        "            ok = False; break",
        "    if ok and better(word, best):",
        "        best = word",
        "return best",
      ],
      code: `def longest_word(words):
    best = ""
    for word in words:
        ok = True
        for i in range(1, len(word) + 1):
            if word[:i] not in words:      # linear scan
                ok = False
                break
        if ok and (len(word) > len(best) or (len(word) == len(best) and word < best)):
            best = word
    return best`,
      steps: [
        {
          title: "Seven words, one rule",
          body:
            "A word is valid only when every prefix of it - including the word itself - appears somewhere in `words`. We test the words in order and keep the best one seen so far.\n\n`best` starts empty, so the first valid word always takes the lead.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "banana", "app", "appl", "ap", "apply", "apple"],
              caption: "7 words · each one is checked from its first letter",
            },
            { kind: "vars", items: [{ name: "best", value: '""' }] },
          ],
        },
        {
          title: "a: its only prefix is a",
          body:
            "The first word is `a`. Its only prefix is `a` itself, and the list contains it at index 0.\n\nValid with length 1 - longer than the empty best - so `best` becomes `a`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "banana", "app", "appl", "ap", "apply", "apple"],
              states: { 0: "found" },
              caption: "prefix 'a' found at index 0",
            },
            {
              kind: "vars",
              items: [
                { name: "len(a)", value: "1" },
                { name: "len(best)", value: "0" },
                { name: "best", value: "'a'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "banana: b is missing",
          body:
            "`banana` needs `b`, `ba`, `ban`, ... - and the very first prefix, `b`, is not in the list. The inner loop stops on the spot and the word is rejected.\n\nInvalid words change nothing: `best` stays `a`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "banana", "app", "appl", "ap", "apply", "apple"],
              states: { 0: "found", 1: "active" },
              caption: "no word starts with just 'b'",
            },
            {
              kind: "vars",
              items: [
                { name: "word", value: "'banana'" },
                { name: "word[:1]", value: "'b'" },
                { name: "found", value: "no", state: "muted" },
                { name: "best", value: "'a'" },
              ],
            },
          ],
        },
        {
          title: "app: a, ap, app all exist",
          body:
            "Every prefix of `app` is in the list: `a` at index 0, `ap` at index 4, `app` at index 2.\n\nLength 3 beats the current best of 1, so `best` becomes `app`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "banana", "app", "appl", "ap", "apply", "apple"],
              states: { 0: "found", 4: "found", 2: "found" },
              caption: "a → 0 · ap → 4 · app → 2",
            },
            {
              kind: "vars",
              items: [
                { name: "len(app)", value: "3" },
                { name: "len(best)", value: "1" },
                { name: "best", value: "'app'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "appl: one more prefix, still valid",
          body:
            "`appl` checks `a`, `ap`, `app` and `appl` - all present at indices 0, 4, 2 and 3.\n\nLength 4 > 3, so `best` grows again to `appl`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "banana", "app", "appl", "ap", "apply", "apple"],
              states: { 0: "found", 4: "found", 2: "found", 3: "found" },
              caption: "a → 0 · ap → 4 · app → 2 · appl → 3",
            },
            {
              kind: "vars",
              items: [
                { name: "len(appl)", value: "4" },
                { name: "len(best)", value: "3" },
                { name: "best", value: "'appl'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ap: valid but shorter → skip",
          body:
            "`ap` is valid too, but it has only 2 letters while `best = appl` has 4.\n\nThe `if` accepts a word only when it is longer, or equally long and lexicographically smaller. Neither holds, so the best stays `appl`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "banana", "app", "appl", "ap", "apply", "apple"],
              states: { 0: "found", 4: "found" },
              caption: "'a' and 'ap' both exist",
            },
            {
              kind: "vars",
              items: [
                { name: "len(ap)", value: "2" },
                { name: "len(best)", value: "4" },
                { name: "longer?", value: "no", state: "muted" },
                { name: "best", value: "'appl'" },
              ],
            },
          ],
        },
        {
          title: "apply: 5 beats 4",
          body:
            "`apply` finds all five of its prefixes: `a`, `ap`, `app`, `appl`, `apply`.\n\nLength 5 beats 4, so it becomes the new best no matter how it is spelled.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "banana", "app", "appl", "ap", "apply", "apple"],
              states: { 0: "found", 4: "found", 2: "found", 3: "found", 5: "found" },
              caption: "a → 0 · ap → 4 · app → 2 · appl → 3 · apply → 5",
            },
            {
              kind: "vars",
              items: [
                { name: "len(apply)", value: "5" },
                { name: "len(best)", value: "4" },
                { name: "best", value: "'apply'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "apple: valid too, length ties",
          body:
            "`apple` also passes every prefix check. Its length is 5 - exactly equal to `best = apply` - so the length test cannot decide.\n\nThe tie-break is lexicographic: `apple` and `apply` share `appl`, then `e` comes before `y`, so `apple` is the smaller string.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "apple",
              values: ["a", "p", "p", "l", "e"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "compare" },
            },
            {
              kind: "array",
              label: "apply",
              values: ["a", "p", "p", "l", "y"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "len(apple)", value: "5" },
                { name: "len(best)", value: "5" },
                { name: "'apple' < 'apply'", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "apple wins the tie",
          body:
            "Equal length, smaller spelling - `best` becomes `apple`. No word is left to check, so that is the answer.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["a", "banana", "app", "appl", "ap", "apply", "apple"],
              states: {
                0: "muted",
                1: "muted",
                2: "muted",
                3: "muted",
                4: "muted",
                5: "muted",
                6: "found",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: '"apple"',
              sub: "longest · lexicographically smallest",
            },
          ],
        },
      ],
    },
    {
      id: "sort-valid-set",
      name: "Sort + valid set",
      tagline: "Process short words first: a word is valid exactly when its prefix already is.",
      time: "O(n log n · L)",
      space: "O(n · L)",
      pseudocode: [
        'best, valid = "", set()',
        "for word in sorted(words, key=(len, word)):",
        "    if len(word) == 1 or word[:-1] in valid:",
        "        valid.add(word)",
        "        if len(word) > len(best):",
        "            best = word",
        "return best",
      ],
      code: `def longest_word(words):
    best = ""
    valid = set()
    for word in sorted(words, key=lambda w: (len(w), w)):
        if len(word) == 1 or word[:-1] in valid:
            valid.add(word)
            if len(word) > len(best):
                best = word
    return best`,
      steps: [
        {
          title: "Sort by length, then alphabetically",
          body:
            "Shorter words are processed first, so a word's prefix is always handled before the word itself. Inside one length, alphabetical order means the first long valid word is also the lexicographically smallest.\n\nSorted: `a, ap, app, appl, apple, apply, banana`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted words",
              values: ["a", "ap", "app", "appl", "apple", "apply", "banana"],
              caption: "lengths 1, 2, 3, 4, 5, 5, 6",
            },
            { kind: "hash", label: "valid", entries: [], emptyHint: "no valid words yet" },
            { kind: "vars", items: [{ name: "best", value: '""' }] },
          ],
        },
        {
          title: "a: length 1 → always valid",
          body:
            "A one-letter word has no proper prefix, so the shortcut `len(word) == 1` accepts it immediately and `valid` becomes `{a}`.\n\nIt is also longer than the empty best, so `best = a`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted words",
              values: ["a", "ap", "app", "appl", "apple", "apply", "banana"],
              states: { 0: "found" },
            },
            { kind: "hash", label: "valid", entries: [{ key: "a", value: "len 1", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "'a'", state: "new" }] },
          ],
        },
        {
          title: "ap: a is valid → add",
          body:
            "`ap` is not a one-letter word, so it checks `word[:-1] = a` in the set - it is there.\n\n`valid` grows to `{a, ap}`, and length 2 beats 1, so `best = ap`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "valid", entries: [
              { key: "a", value: "len 1", state: "found" },
              { key: "ap", value: "prefix a", state: "new" },
            ] },
            { kind: "vars", items: [{ name: "len(ap)", value: "2" }, { name: "len(best)", value: "1" }, { name: "best", value: "'ap'", state: "new" }] },
          ],
        },
        {
          title: "app: ap is valid → add",
          body:
            "The prefix `ap` is in the set, so `app` is valid by the same rule. Length 3 beats 2 - `best = app`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "valid", entries: [
              { key: "a", value: "len 1", state: "found" },
              { key: "ap", value: "prefix a", state: "found" },
              { key: "app", value: "prefix ap", state: "new" },
            ] },
            { kind: "vars", items: [{ name: "best", value: "'app'", state: "new" }] },
          ],
        },
        {
          title: "appl: app is valid → add",
          body:
            "Same pattern: `app` is valid, so `appl` joins the set and `best` becomes `appl`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "valid", entries: [
              { key: "a", value: "len 1", state: "found" },
              { key: "ap", value: "prefix a", state: "found" },
              { key: "app", value: "prefix ap", state: "found" },
              { key: "appl", value: "prefix app", state: "new" },
            ] },
            { kind: "vars", items: [{ name: "best", value: "'appl'", state: "new" }] },
          ],
        },
        {
          title: "apple: appl is valid → add, 5 > 4",
          body:
            "`appl` is already valid, so `apple` is added too. It is longer than `best = appl`, so it becomes the new best.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "valid", entries: [
              { key: "a", value: "len 1", state: "found" },
              { key: "ap", value: "prefix a", state: "found" },
              { key: "app", value: "prefix ap", state: "found" },
              { key: "appl", value: "prefix app", state: "found" },
              { key: "apple", value: "prefix appl", state: "new" },
            ] },
            { kind: "vars", items: [{ name: "len(apple)", value: "5" }, { name: "len(best)", value: "4" }, { name: "best", value: "'apple'", state: "new" }] },
          ],
        },
        {
          title: "apply: added, not longer",
          body:
            "`apply`'s prefix `appl` is valid as well, so it enters the set. But `best` is already `apple`, with the same length.\n\nThe update uses a strict `>`, so nothing changes - and because the words were sorted alphabetically, `apple` was seen first and stays.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "valid", entries: [
              { key: "apple", value: "prefix appl", state: "found" },
              { key: "apply", value: "prefix appl", state: "new" },
            ] },
            {
              kind: "vars",
              items: [
                { name: "len(apply)", value: "5" },
                { name: "len(best)", value: "5" },
                { name: "5 > 5", value: "no", state: "muted" },
                { name: "best", value: "'apple'" },
              ],
            },
          ],
        },
        {
          title: "banana: banan is missing",
          body:
            "`banana` checks its prefix `banan`, which is not in the set - the chain was broken at `b` long ago. Nothing is added and `best` is untouched.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted words",
              values: ["a", "ap", "app", "appl", "apple", "apply", "banana"],
              states: { 6: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "word[:-1]", value: "'banan'" },
                { name: "in valid", value: "no", state: "muted" },
                { name: "best", value: "'apple'" },
              ],
            },
          ],
        },
        {
          title: "Set is complete → answer",
          body:
            "Every word was either added or rejected. The last word that improved `best` was `apple` - the longest valid word, and the smallest among the longest.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "valid", entries: [
              { key: "a", value: "len 1" },
              { key: "ap", value: "prefix a" },
              { key: "app", value: "prefix ap" },
              { key: "appl", value: "prefix app" },
              { key: "apple", value: "prefix appl", state: "found" },
              { key: "apply", value: "prefix appl" },
            ] },
            {
              kind: "answer",
              label: "return",
              value: '"apple"',
              sub: "longest · lexicographically smallest",
            },
          ],
        },
      ],
    },
    {
      id: "trie-dfs",
      name: "Trie + DFS",
      tagline: "Store all words in a trie, then walk only through nodes that are word ends.",
      time: "O(total characters)",
      space: "O(total characters)",
      pseudocode: [
        "trie = {}",
        "for word in words:",
        "    walk the letters, creating nodes",
        "    mark the last node with word",
        'best, stack = "", [trie]',
        "while stack:",
        "    node = stack.pop()",
        "    for child in node's children:",
        "        if child is not a word end: continue",
        "        if child's word is longer, or ties and is smaller:",
        "            best = child's word",
        "        stack.append(child)",
        "return best",
      ],
      code: `def longest_word(words):
    trie = {}
    for word in words:
        node = trie
        for c in word:
            node = node.setdefault(c, {})
        node["#"] = word

    best = ""
    stack = [trie]
    while stack:
        node = stack.pop()
        for c, child in node.items():
            if c == "#" or "#" not in child:
                continue
            if len(child["#"]) > len(best) or (len(child["#"]) == len(best) and child["#"] < best):
                best = child["#"]
            stack.append(child)
    return best`,
      steps: [
        {
          title: "Insert every word into a trie",
          body:
            "Each node is one prefix. Inserting a word walks its letters, creating a child only when it is missing, and stores the full word under `#` at the last node.\n\nShared prefixes share nodes: `apple` and `apply` both travel `a → ap → app → appl` before splitting.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "trie · # = word end, then children",
              entries: [
                { key: "root", value: "a, b" },
                { key: "a", value: "#a · p" },
                { key: "ap", value: "#ap · p" },
                { key: "app", value: "#app · l" },
                { key: "appl", value: "#appl · e, y" },
                { key: "apple", value: "#apple" },
                { key: "apply", value: "#apply" },
                { key: "b", value: "chain → #banana" },
              ],
            },
          ],
        },
        {
          title: "Start the DFS at the root",
          body:
            "The stack holds nodes still to visit and `best` starts empty. A branch may only continue while every node on it is a word end - so the walk prunes as soon as a prefix is missing.\n\nPopping the root begins the walk.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "root", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: '""' }] },
          ],
        },
        {
          title: "root: b is not a word end",
          body:
            "Root has two children, `a` and `b`. `b` exists in the trie, but no word ends there - `banana` only ends six letters later - so it cannot be part of a valid answer and is skipped.\n\nThe `continue` does exactly that: no push, no update.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "root", value: "a, b", state: "active" },
                { key: "b", value: "chain → #banana", state: "muted" },
              ],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "a is a word end",
          body:
            "`a` has a `#` marker, so it is a valid word. Length 1 beats the empty best, so `best = a`, and the node is pushed so its subtree can be explored.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "a", value: "#a · p", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "a", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "'a'", state: "new" }] },
          ],
        },
        {
          title: "pop a: ap is a word end",
          body:
            "After popping `a`, the loop looks at its only child, `ap`. The child is a word end too, so `best` becomes `ap` and the walk continues deeper.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "a", value: "#a · p", state: "muted" },
                { key: "ap", value: "#ap · p", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "ap", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "'ap'", state: "new" }] },
          ],
        },
        {
          title: "pop ap: app is a word end",
          body:
            "The next child is `app`. It is a word end, so `best = app` - every step so far has been a valid prefix chain.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "ap", value: "#ap · p", state: "muted" },
                { key: "app", value: "#app · l", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "app", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "'app'", state: "new" }] },
          ],
        },
        {
          title: "pop app: appl is a word end",
          body:
            "Same again: `appl` has a `#` marker, so `best = appl` and the node goes on the stack.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "app", value: "#app · l", state: "muted" },
                { key: "appl", value: "#appl · e, y", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "appl", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "'appl'", state: "new" }] },
          ],
        },
        {
          title: "apple: 5 beats 4",
          body:
            "`appl` has two children, `e` (apple) and `y` (apply). Both are word ends.\n\nFirst `apple`: its length 5 is greater than the current best 4, so it replaces `appl` and is pushed.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "appl", value: "#appl · e, y", state: "active" },
                { key: "apple", value: "#apple", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "apple", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "len(apple)", value: "5" },
                { name: "len(best)", value: "4" },
                { name: "best", value: "'apple'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "apply: ties at 5, but is larger",
          body:
            "Next child is `apply`. It is also 5 letters, so the length test is a tie - now the lexicographic test decides: compare `apply` with `apple`. They share `appl`, then `y` > `e`, so `apply` is **not** smaller.\n\nNo update: `best` stays `apple`. The node is still pushed.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "apple",
              values: ["a", "p", "p", "l", "e"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "compare" },
            },
            {
              kind: "array",
              label: "apply",
              values: ["a", "p", "p", "l", "y"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "5 == 5", value: "tie", state: "active" },
                { name: "'apply' < 'apple'", value: "no", state: "muted" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "apple" }, { value: "apply", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Stack empties → return apple",
          body:
            "Both leaves have no children, so the stack drains and the loop ends. The best word seen on a fully valid prefix chain is `apple`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "answer",
              label: "return",
              value: '"apple"',
              sub: "O(total characters) time and space",
            },
          ],
        },
      ],
    },
  ],
};
