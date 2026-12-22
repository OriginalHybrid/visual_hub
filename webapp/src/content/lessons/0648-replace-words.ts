import type { Lesson } from "../../lib/types";

export const replaceWords: Lesson = {
  question: 648,
  statement:
    "In English a root can be followed by more letters to form a longer word, called a derivative. Given a `dictionary` of roots and a `sentence`, replace every word that starts with a root by the shortest such root. Words without a matching root stay as they are, and the result is joined with single spaces.",
  example: {
    input: 'dictionary = ["cat", "bat", "rat"], sentence = "the cattle was rattled by the battery"',
    output: '"the cat was rat by the bat"',
    explanation: "cattle → cat, rattled → rat, battery → bat; the, was and by have no root and are kept.",
  },
  tags: ["Array", "Hash Table", "String", "Trie"],
  approaches: [
    {
      id: "check-every-root",
      name: "Check every root",
      tagline: "For each word, test every root and keep the shortest one that matches.",
      time: "O(D·S)",
      space: "O(S)",
      pseudocode: [
        "result = []",
        "for word in sentence.split():",
        "    best = word",
        "    for root in dictionary:",
        "        if word.startswith(root) and len(root) < len(best):",
        "            best = root",
        "    result.append(best)",
        'return " ".join(result)',
      ],
      code: `def replace_words(dictionary, sentence):
    result = []
    for word in sentence.split():
        best = word
        for root in dictionary:
            if word.startswith(root) and len(root) < len(best):
                best = root
        result.append(best)
    return " ".join(result)`,
      steps: [
        {
          title: "Split the sentence",
          body:
            "We process the sentence word by word. For each word `best` starts as the word itself, then every root gets a chance to shorten it.\n\nThe dictionary has three roots, all length 3.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["the", "cattle", "was", "rattled", "by", "the", "battery"],
              states: { 0: "active" },
              pointers: [{ name: "word", index: 0 }],
            },
            {
              kind: "hash",
              label: "dictionary",
              entries: [
                { key: "cat", value: "len 3" },
                { key: "bat", value: "len 3" },
                { key: "rat", value: "len 3" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "the" }] },
          ],
        },
        {
          title: "the vs every root",
          body:
            "`word.startswith(root)` compares the first letters. `the` starts with t, but the roots start with c, b and r - every check fails on letter 1.\n\nNo root is a prefix, so `best` stays `the`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["t", "h", "e"],
              states: { 0: "compare" },
            },
            {
              kind: "hash",
              label: "dictionary",
              entries: [
                { key: "cat", value: "c ≠ t", state: "muted" },
                { key: "bat", value: "b ≠ t", state: "muted" },
                { key: "rat", value: "r ≠ t", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "startswith", value: "none" }] },
          ],
        },
        {
          title: "Keep the; move to cattle",
          body:
            "No root matched, so `best` is still `the` and it is appended unchanged. The loop moves to the next word: `cattle`, and `best` resets to it.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["the", "cattle", "was", "rattled", "by", "the", "battery"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "word", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: '["the"]' },
                { name: "best", value: "cattle" },
              ],
            },
          ],
        },
        {
          title: "cat matches the first 3 letters",
          body:
            "Now compare `cat` with `cattle` letter by letter: c = c, a = a, t = t. All three letters of the root match the start of the word - `cattle[:3] == cat`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word = cattle",
              chars: true,
              values: ["c", "a", "t", "t", "l", "e"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "dictionary",
              entries: [
                { key: "cat", value: "c-a-t ✓", state: "found" },
                { key: "bat", value: "len 3" },
                { key: "rat", value: "len 3" },
              ],
            },
            { kind: "vars", items: [{ name: "match", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "3 < 6 → best becomes cat",
          body:
            "The root matches, but we also need it to be shorter than the current best: `len(cat) = 3` against `len(cattle) = 6`.\n\n3 is smaller, so `best = cat`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "6",
              result: "true",
              verdict: "match",
              verdictText: "cat is shorter than cattle",
            },
            {
              kind: "array",
              label: "word = cattle",
              chars: true,
              values: ["c", "a", "t", "t", "l", "e"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "cat", state: "found" }] },
          ],
        },
        {
          title: "bat and rat miss",
          body:
            "The remaining roots are compared the same way. `bat` starts with b and `rat` with r, while `cattle` starts with c - both fail on the very first letter, so neither can beat `cat`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word = cattle",
              chars: true,
              values: ["c", "a", "t", "t", "l", "e"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "dictionary",
              entries: [
                { key: "bat", value: "b ≠ c", state: "muted" },
                { key: "rat", value: "r ≠ c", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "cat" }] },
          ],
        },
        {
          title: "Store cat; next is rattled",
          body:
            'The inner loop is over, so `cat` is appended: `result = ["the", "cat"]`. The word `was` matches no root either and is kept unchanged.\n\nNext interesting word: `rattled` - `best` starts as the whole word again.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["the", "cattle", "was", "rattled", "by", "the", "battery"],
              states: { 1: "found", 3: "active" },
              pointers: [{ name: "word", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: '["the", "cat", "was"]' },
                { name: "best", value: "rattled" },
              ],
            },
          ],
        },
        {
          title: "rat matches rattled",
          body:
            "`rattled` starts with r. `cat` and `bat` fail immediately; `rat` is compared letter by letter and matches r-a-t.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word = rattled",
              chars: true,
              values: ["r", "a", "t", "t", "l", "e", "d"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "dictionary",
              entries: [
                { key: "cat", value: "c ≠ r", state: "muted" },
                { key: "bat", value: "b ≠ r", state: "muted" },
                { key: "rat", value: "r-a-t ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "match", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "3 < 7 → best becomes rat",
          body: "`len(rat) = 3` is shorter than `len(rattled) = 7`, so `best` drops to `rat`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "7",
              result: "true",
              verdict: "match",
              verdictText: "rat is shorter than rattled",
            },
            {
              kind: "array",
              label: "word = rattled",
              chars: true,
              values: ["r", "a", "t", "t", "l", "e", "d"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "rat", state: "found" }] },
          ],
        },
        {
          title: "battery: bat matches too",
          body:
            "`by` and the second `the` are kept unchanged on the way, and now the last word is `battery`. It starts with b, so `bat` matches its first three letters, and 3 is shorter than 7. `cat` and `rat` fail on the first letter.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word = battery",
              chars: true,
              values: ["b", "a", "t", "t", "e", "r", "y"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "dictionary",
              entries: [
                { key: "cat", value: "c ≠ b", state: "muted" },
                { key: "bat", value: "b-a-t ✓", state: "found" },
                { key: "rat", value: "r ≠ b", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "7",
              result: "true",
              verdict: "match",
              verdictText: "bat is shorter than battery",
            },
          ],
        },
        {
          title: "Join the replaced words",
          body:
            "`bat` wins for battery, so every word is resolved. `was` and `by` never matched a root and were kept unchanged.\n\nJoin with spaces - that is the returned sentence.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["the", "cat", "was", "rat", "by", "the", "bat"],
              states: { 1: "found", 3: "found", 6: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "the cat was rat by the bat",
              sub: "shortest root for every derivative",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-set",
      name: "Prefix set",
      tagline: "Put the roots in a set, then grow each word's prefix one letter at a time until it hits.",
      time: "O(S) average",
      space: "O(D·L)",
      pseudocode: [
        "roots = set(dictionary)",
        "result = []",
        "for word in sentence.split():",
        "    for i in 1..len(word):",
        "        if word[:i] in roots:",
        "            result.append(word[:i]); break",
        "    else:",
        "        result.append(word)",
        'return " ".join(result)',
      ],
      code: `def replace_words(dictionary, sentence):
    roots = set(dictionary)
    result = []
    for word in sentence.split():
        for i in range(1, len(word) + 1):
            if word[:i] in roots:
                result.append(word[:i])
                break
        else:
            result.append(word)
    return " ".join(result)`,
      steps: [
        {
          title: "Build the root set",
          body:
            "Instead of comparing a word with every root, store the roots in a set. Then the question becomes: is this prefix a root? One O(1) probe instead of a scan.\n\nWe start with the first word, `the`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "cat", value: "in set" },
                { key: "bat", value: "in set" },
                { key: "rat", value: "in set" },
              ],
            },
            {
              kind: "array",
              label: "words",
              values: ["the", "cattle", "was", "rattled", "by", "the", "battery"],
              states: { 0: "active" },
              pointers: [{ name: "word", index: 0 }],
            },
            { kind: "vars", items: [{ name: "word", value: "the" }] },
          ],
        },
        {
          title: "the: t, th, the all miss",
          body:
            "Grow the prefix one letter at a time and probe the set: `t` - miss, `th` - miss, `the` - miss.\n\nThe loop ends without a `break`, so the `else` branch appends the word unchanged.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["t", "h", "e"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "cat", value: "in set" },
                { key: "bat", value: "in set" },
                { key: "rat", value: "in set" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefixes tried", value: "t, th, the" },
                { name: "lookup", value: "miss", state: "muted" },
                { name: "result", value: '["the"]' },
              ],
            },
          ],
        },
        {
          title: "cattle: c and ca miss",
          body:
            "Next word `cattle`. The first two prefixes `c` and `ca` are not roots, so keep growing.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word = cattle",
              chars: true,
              values: ["c", "a", "t", "t", "l", "e"],
              states: { 0: "visited", 1: "compare" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "cat", value: "in set" },
                { key: "bat", value: "in set" },
                { key: "rat", value: "in set" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "ca" },
                { name: "lookup", value: "miss", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "cattle: cat hits at i = 3",
          body:
            "At `i = 3` the prefix is `cat`, and `cat` is in the set. One probe found the shortest root, because prefixes are tried from short to long.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word = cattle",
              chars: true,
              values: ["c", "a", "t", "t", "l", "e"],
              states: { 0: "visited", 1: "visited", 2: "found" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "cat", value: "hit!", state: "found" },
                { key: "bat", value: "in set" },
                { key: "rat", value: "in set" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "cat" },
                { name: "lookup", value: "hit", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append cat; was is next",
          body:
            "The `break` fires and `cat` is appended. The next word `was` is short - watch it exhaust its prefixes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["the", "cattle", "was", "rattled", "by", "the", "battery"],
              states: { 1: "found", 2: "active" },
              pointers: [{ name: "word", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: '["the", "cat"]' },
                { name: "word", value: "was" },
              ],
            },
          ],
        },
        {
          title: "was: no prefix is a root",
          body:
            "`w`, `wa` and `was` are all probed and all miss. Again the `else` branch keeps the original word.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word = was",
              chars: true,
              values: ["w", "a", "s"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "cat", value: "in set" },
                { key: "bat", value: "in set" },
                { key: "rat", value: "in set" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefixes tried", value: "w, wa, was" },
                { name: "lookup", value: "miss", state: "muted" },
                { name: "result", value: '["the", "cat", "was"]' },
              ],
            },
          ],
        },
        {
          title: "rattled: rat hits at i = 3",
          body:
            "`r` and `ra` miss, then `rat` is in the set at `i = 3`. The shortest root wins automatically because the prefix grows from 1 upward.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word = rattled",
              chars: true,
              values: ["r", "a", "t", "t", "l", "e", "d"],
              states: { 0: "visited", 1: "visited", 2: "found" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "rat", value: "hit!", state: "found" },
                { key: "cat", value: "in set" },
                { key: "bat", value: "in set" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "rat" },
                { name: "lookup", value: "hit", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append rat; battery next",
          body:
            "`rat` is appended. `by` and the second `the` have no root prefix, so they are kept too - only `battery` is left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["the", "cattle", "was", "rattled", "by", "the", "battery"],
              states: { 3: "found", 6: "active" },
              pointers: [{ name: "word", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: '["the", "cat", "was", "rat", "by", "the"]' },
                { name: "word", value: "battery" },
              ],
            },
          ],
        },
        {
          title: "battery: bat hits at i = 3",
          body:
            "`b` and `ba` miss, then `bat` hits. This is the same three-probe pattern as before.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word = battery",
              chars: true,
              values: ["b", "a", "t", "t", "e", "r", "y"],
              states: { 0: "visited", 1: "visited", 2: "found" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "bat", value: "hit!", state: "found" },
                { key: "cat", value: "in set" },
                { key: "rat", value: "in set" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "bat" },
                { name: "lookup", value: "hit", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Join the results",
          body:
            "`by` and the second `the` also exhaust their prefixes and are kept. Every word is in `result`, so join with spaces.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["the", "cat", "was", "rat", "by", "the", "bat"],
              states: { 1: "found", 3: "found", 6: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "the cat was rat by the bat",
              sub: "O(S) average time with a set",
            },
          ],
        },
      ],
    },
    {
      id: "trie",
      name: "Trie of roots",
      tagline: "Nest the roots in a trie and walk each word down it - stop the moment a root ends.",
      time: "O(D·L + S)",
      space: "O(D·L)",
      pseudocode: [
        "trie = {}",
        "for root in dictionary:",
        "    node = trie",
        "    for ch in root:",
        "        node = node.setdefault(ch, {})",
        '    node["#"] = True       # a root ends here',
        "result = []",
        "for word in sentence.split():",
        "    node, out = trie, word",
        "    for i, ch in enumerate(word):",
        "        if ch not in node: break",
        "        node = node[ch]",
        '        if "#" in node: out = word[:i+1]; break',
        "    result.append(out)",
        'return " ".join(result)',
      ],
      code: `def replace_words(dictionary, sentence):
    trie = {}
    for root in dictionary:
        node = trie
        for ch in root:
            node = node.setdefault(ch, {})
        node["#"] = True
    result = []
    for word in sentence.split():
        node, out = trie, word
        for i, ch in enumerate(word):
            if ch not in node:
                break
            node = node[ch]
            if "#" in node:
                out = word[:i + 1]
                break
        result.append(out)
    return " ".join(result)`,
      steps: [
        {
          title: "Insert cat into the trie",
          body:
            "A trie stores shared prefixes only once. Insert `cat`: from the root follow (or create) c, then a, then t, and mark the t node with `#` meaning \"a root ends here\".\n\nThe hash below shows each path and its children.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dictionary",
              values: ["cat", "bat", "rat"],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            {
              kind: "hash",
              label: "trie (path → children)",
              entries: [
                { key: "root", value: "c" },
                { key: "c", value: "a" },
                { key: "ca", value: "t" },
                { key: "cat", value: "#", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Insert bat and rat",
          body:
            "`bat` shares nothing with `cat`, so it gets its own b → a → t branch. `rat` does the same under r.\n\nNow every root is a path ending in `#`, and shared prefixes would be stored once.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dictionary",
              values: ["cat", "bat", "rat"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "root", index: 2 }],
            },
            {
              kind: "hash",
              label: "trie (path → children)",
              entries: [
                { key: "root", value: "c b r" },
                { key: "c", value: "a" },
                { key: "ca", value: "t" },
                { key: "cat", value: "#" },
                { key: "b", value: "a", state: "new" },
                { key: "ba", value: "t", state: "new" },
                { key: "bat", value: "#", state: "new" },
                { key: "r", value: "a", state: "new" },
                { key: "ra", value: "t", state: "new" },
                { key: "rat", value: "#", state: "new" },
              ],
            },
          ],
        },
        {
          title: "the: no t child → keep it",
          body:
            "The first sentence word is `the`. Walk it: t is not a child of the root (only c, b, r), so the loop breaks and `out` stays the original word.\n\nLater `was` fails at w the same way, and `by` enters b but then y is missing.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "word = the",
              chars: true,
              values: ["t", "h", "e"],
              states: { 0: "compare" },
            },
            {
              kind: "hash",
              label: "trie (path → children)",
              entries: [
                { key: "root", value: "c b r", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "out", value: "the" },
                { name: "result", value: '["the"]' },
              ],
            },
          ],
        },
        {
          title: "cattle: walk c → a → t",
          body:
            "For each letter: is it a child of the current node? `c` is under root, `a` is under c, `t` is under ca - ending at node `cat`.\n\nThat node carries `#`, so a root ends exactly here.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "word = cattle",
              chars: true,
              values: ["c", "a", "t", "t", "l", "e"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "trie (path → children)",
              entries: [
                { key: "root", value: "c b r", state: "muted" },
                { key: "c", value: "a", state: "active" },
                { key: "ca", value: "t", state: "active" },
                { key: "cat", value: "#", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Replace cattle with cat",
          body:
            "The `#` marker means we can stop early: the shortest root is the path so far, `word[:i+1] = cat`.\n\nNo need to look at the rest of `cattle`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "word = cattle",
              chars: true,
              values: ["c", "a", "t", "t", "l", "e"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "out", value: "cat", state: "found" },
                { name: "result", value: '["the", "cat"]' },
              ],
            },
          ],
        },
        {
          title: "rattled: r → a → t hits #",
          body:
            "Same walk: r is under root, a under r, t under ra - and node `rat` is terminal. The prefix `rat` is the replacement.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "word = rattled",
              chars: true,
              values: ["r", "a", "t", "t", "l", "e", "d"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "trie (path → children)",
              entries: [
                { key: "root", value: "c b r", state: "muted" },
                { key: "r", value: "a", state: "active" },
                { key: "ra", value: "t", state: "active" },
                { key: "rat", value: "#", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Replace rattled with rat",
          body:
            "`out = rattled[:3] = rat`. The word is done after three letters instead of seven.\n\n`was` in between matched nothing and was kept as it was.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "word = rattled",
              chars: true,
              values: ["r", "a", "t", "t", "l", "e", "d"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "out", value: "rat", state: "found" },
                { name: "result", value: '["the", "cat", "was", "rat"]' },
              ],
            },
          ],
        },
        {
          title: "battery: b → a → t hits #",
          body: "b under root, a under b, t under ba - node `bat` is terminal.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "word = battery",
              chars: true,
              values: ["b", "a", "t", "t", "e", "r", "y"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "trie (path → children)",
              entries: [
                { key: "root", value: "c b r", state: "muted" },
                { key: "b", value: "a", state: "active" },
                { key: "ba", value: "t", state: "active" },
                { key: "bat", value: "#", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Replace battery with bat",
          body: "`out = battery[:3] = bat`, another early stop thanks to the `#` marker.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "word = battery",
              chars: true,
              values: ["b", "a", "t", "t", "e", "r", "y"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "out", value: "bat", state: "found" },
                { name: "result", value: '["the", "cat", "was", "rat", "by", "the", "bat"]' },
              ],
            },
          ],
        },
        {
          title: "Join everything",
          body:
            "Every word was either shortened at a `#` node or kept. The trie needed each root's letters once, and each sentence letter is walked at most once - linear work.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["the", "cat", "was", "rat", "by", "the", "bat"],
              states: { 1: "found", 3: "found", 6: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "the cat was rat by the bat",
              sub: "trie walk: stop at the first #",
            },
          ],
        },
      ],
    },
  ],
};
