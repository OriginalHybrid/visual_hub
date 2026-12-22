import type { Lesson } from "../../lib/types";

export const palindromePairs: Lesson = {
  question: 336,
  statement:
    "Given a list of unique words, return all pairs of distinct indices `(i, j)` such that the concatenation `words[i] + words[j]` is a palindrome. The order of the pairs does not matter.",
  example: {
    input: 'words = ["abcd","dcba","lls","s","sssll"]',
    output: "[[0,1],[1,0],[3,2],[2,4]]",
    explanation: '"abcddcba", "dcbaabcd", "slls" and "llssssll" are all palindromes.',
  },
  tags: ["Array", "Hash Table", "String", "Trie"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every ordered pair, join it, and check whether the result reads the same backwards.",
      time: "O(n² · k)",
      space: "O(1)",
      pseudocode: [
        "res = []",
        "for i in range(n):",
        "    for j in range(n):",
        "        if i != j:",
        "            joined = words[i] + words[j]",
        "            if joined == joined[::-1]:",
        "                res.append([i, j])",
        "return res",
      ],
      code: `def palindrome_pairs(words):
    res = []
    for i in range(len(words)):
        for j in range(len(words)):
            if i != j:
                joined = words[i] + words[j]
                if joined == joined[::-1]:
                    res.append([i, j])
    return res`,
      steps: [
        {
          title: "Ordered pairs: (0,1) and (1,0) both count",
          body:
            "A pair is **ordered**: `words[i] + words[j]` and `words[j] + words[i]` are different strings, so both directions must be tried.\n\nWith 5 words there are 5·4 = 20 ordered pairs. Start with `i = 0`, `j = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              caption: "i and j must differ",
            },
            { kind: "vars", items: [{ name: "res", value: "[]" }] },
          ],
        },
        {
          title: 'Join (0,1): "abcd" + "dcba"',
          body:
            "First compute the concatenation, nothing else: `words[0] + words[1]` = \"abcd\" + \"dcba\" = **\"abcddcba\"**.\n\nThis is the string we are about to test.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "abcd + dcba", tone: "amber" }],
            },
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["a", "b", "c", "d", "d", "c", "b", "a"],
              caption: "abcddcba",
            },
          ],
        },
        {
          title: "Its reverse is identical → keep [0, 1]",
          body:
            "Reverse the joined string character by character: \"abcddcba\" reversed is \"abcddcba\" - the same. A string equal to its reverse is a palindrome.\n\nSo append `[0, 1]` to `res`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["a", "b", "c", "d", "d", "c", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            {
              kind: "array",
              label: "reversed",
              chars: true,
              values: ["a", "b", "c", "d", "d", "c", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "equal", value: "yes", state: "found" }, { name: "res", value: "[[0, 1]]", state: "new" }] },
          ],
        },
        {
          title: 'Join (1,0): "dcba" + "abcd"',
          body:
            "Next ordered pair: `i = 1`, `j = 0`. Join them: \"dcba\" + \"abcd\" = **\"dcbaabcd\"**.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 1: "active", 0: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 0, label: "dcba + abcd", tone: "amber" }],
            },
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["d", "c", "b", "a", "a", "b", "c", "d"],
              caption: "dcbaabcd",
            },
          ],
        },
        {
          title: "Also symmetric → keep [1, 0]",
          body:
            "Reverse \"dcbaabcd\": d-c-b-a-a-b-c-d mirrored is d-c-b-a-a-b-c-d - identical. Another palindrome, so `res` becomes `[[0, 1], [1, 0]]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["d", "c", "b", "a", "a", "b", "c", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            {
              kind: "array",
              label: "reversed",
              chars: true,
              values: ["d", "c", "b", "a", "a", "b", "c", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "equal", value: "yes", state: "found" }, { name: "res", value: "[[0, 1], [1, 0]]", state: "new" }] },
          ],
        },
        {
          title: 'Join (2,3): "lls" + "s"',
          body: "Now a pair that should fail: \"lls\" + \"s\" = **\"llss\"**.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "lls + s", tone: "amber" }],
            },
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["l", "l", "s", "s"],
              caption: "llss",
            },
          ],
        },
        {
          title: 'Reverse "llss" is "ssll" → reject',
          body:
            "Reversing gives \"ssll\", which differs from \"llss\" at the very first character. Not a palindrome - nothing is appended.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["l", "l", "s", "s"],
              states: { 0: "out", 1: "out", 2: "compare", 3: "compare" },
            },
            {
              kind: "array",
              label: "reversed",
              chars: true,
              values: ["s", "s", "l", "l"],
              states: { 0: "compare", 1: "compare", 2: "out", 3: "out" },
            },
            { kind: "vars", items: [{ name: "equal", value: "no", state: "muted" }, { name: "res", value: "[[0, 1], [1, 0]]" }] },
          ],
        },
        {
          title: 'Join (2,4): "lls" + "sssll"',
          body: "Next candidate: \"lls\" + \"sssll\" = **\"llssssll\"**.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 2: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 4, label: "lls + sssll", tone: "amber" }],
            },
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["l", "l", "s", "s", "s", "s", "l", "l"],
              caption: "llssssll",
            },
          ],
        },
        {
          title: "Mirrored exactly → keep [2, 4]",
          body:
            "The reverse of \"llssssll\" is \"llssssll\" - the two `ll` halves hug four `s` in the middle. Append `[2, 4]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["l", "l", "s", "s", "s", "s", "l", "l"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "equal", value: "yes", state: "found" }, { name: "res", value: "[[0, 1], [1, 0], [2, 4]]", state: "new" }] },
          ],
        },
        {
          title: '"slls" mirrors itself → keep [3, 2]',
          body:
            "One more hit: \"s\" + \"lls\" = \"slls\", and its reverse is \"slls\" too - the `ll` sits symmetrically between two `s`. Append `[3, 2]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 3: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 2, label: "s + lls", tone: "amber" }],
            },
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["s", "l", "l", "s"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "reversed", value: '"slls" = joined', state: "found" }, { name: "res", value: "[[0, 1], [1, 0], [2, 4], [3, 2]]", state: "new" }] },
          ],
        },
        {
          title: "Return the four pairs",
          body:
            "The remaining pairs fail, so the final answer is **[[0, 1], [1, 0], [2, 4], [3, 2]]** (any order is accepted).\n\nCorrect - but every pair pays a full join plus a full reverse. With many long words this is far too slow.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The cost",
            text: "20 pairs here, n·(n-1) in general, and each check walks up to 2k characters: O(n² · k).",
          },
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[[0, 1], [1, 0], [2, 4], [3, 2]]", sub: "order may differ" },
          ],
        },
      ],
    },
    {
      id: "split-hash",
      name: "Split + reversed lookup",
      tagline: "For every cut, if one side is a palindrome the other side's reverse must be a word.",
      time: "O(n · k²)",
      space: "O(n · k)",
      pseudocode: [
        "index = {word: i for i, word in enumerate(words)}",
        "res = []",
        "for i, word in enumerate(words):",
        "    for cut in range(len(word) + 1):",
        "        left, right = word[:cut], word[cut:]",
        "        if is_pal(right) and left[::-1] in index:",
        "            res.append([i, index[left[::-1]]])      # if index != i",
        "        if cut > 0 and is_pal(left) and right[::-1] in index:",
        "            res.append([index[right[::-1]], i])    # if index != i",
        "return res",
      ],
      code: `def palindrome_pairs(words):
    def is_pal(s):
        return s == s[::-1]
    index = {word: i for i, word in enumerate(words)}
    res = []
    for i, word in enumerate(words):
        for cut in range(len(word) + 1):
            left, right = word[:cut], word[cut:]
            if is_pal(right) and left[::-1] in index and index[left[::-1]] != i:
                res.append([i, index[left[::-1]]])
            if cut > 0 and is_pal(left) and right[::-1] in index and index[right[::-1]] != i:
                res.append([index[right[::-1]], i])
    return res`,
      steps: [
        {
          title: "Index every word by itself",
          body:
            "Instead of joining pairs blindly, store each word's position in a dictionary. Then for any string we can ask in O(1): *is this a word, and where?*\n\n`index` maps each word to its index.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              caption: "the same words, now also stored in a hash map",
            },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: '"abcd"', value: "0" },
                { key: '"dcba"', value: "1" },
                { key: '"lls"', value: "2" },
                { key: '"s"', value: "3" },
                { key: '"sssll"', value: "4" },
              ],
            },
          ],
        },
        {
          title: 'word "abcd", cut 1: right "bcd"',
          body:
            "Take `word = \"abcd\"` and cut after 1 character: `left = \"a\"`, `right = \"bcd\"`.\n\nFirst check the right side: is \"bcd\" a palindrome? b-c-d reversed is d-c-b - no. The second rule (left is a palindrome, look up the right side's reverse) still applies: \"a\" is a palindrome, so look for \"dcb\" - not present.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left",
              chars: true,
              values: ["a"],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "right",
              chars: true,
              values: ["b", "c", "d"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "hash",
              label: "index lookups",
              entries: [{ key: '"dcb"', value: "not found", state: "muted" }],
            },
            { kind: "vars", items: [{ name: "is_pal(right)", value: "no", state: "muted" }, { name: "is_pal(left)", value: "yes", state: "found" }] },
          ],
        },
        {
          title: 'word "abcd", cut 4: right is ""',
          body:
            "Cut after all 4 characters: `left = \"abcd\"`, `right = \"\"`. The empty string is trivially a palindrome, so the first rule fires: look up `left[::-1]` = **\"dcba\"**.\n\nThat lookup is the computation for this step - \"dcba\" is in the index at position 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "left",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "array",
              label: "right",
              chars: true,
              values: ["·"],
              states: { 0: "muted" },
              caption: 'empty string is a palindrome',
            },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: '"abcd"', value: "0" },
                { key: '"dcba"', value: "1", state: "found" },
                { key: '"lls"', value: "2" },
                { key: '"s"', value: "3" },
                { key: '"sssll"', value: "4" },
              ],
            },
          ],
        },
        {
          title: "Found at index 1 → append [0, 1]",
          body:
            "`index[\"dcba\"] = 1`, and 1 ≠ 0, so `[i, index[left[::-1]]] = [0, 1]` is appended. (The second rule is skipped: \"abcd\" is not a palindrome.)",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 0: "found", 1: "found" },
              connectors: [{ from: 0, to: 1, label: "abcd + dcba", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "pair", value: "[0, 1]", state: "found" }, { name: "res", value: "[[0, 1]]", state: "new" }] },
          ],
        },
        {
          title: 'word "dcba", cut 4: look up "abcd"',
          body:
            "Same shape from the other side: for \"dcba\" at cut 4, `left = \"dcba\"`, `right = \"\"`. Since the right side is a palindrome, look up `left[::-1]` = \"abcd\" - found at 0.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "left",
              chars: true,
              values: ["d", "c", "b", "a"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: '"abcd"', value: "0", state: "found" },
                { key: '"dcba"', value: "1", state: "active" },
                { key: '"lls"', value: "2" },
                { key: '"s"', value: "3" },
                { key: '"sssll"', value: "4" },
              ],
            },
            { kind: "vars", items: [{ name: "is_pal('')", value: "yes" }, { name: "lookup 'abcd'", value: "→ 0", state: "found" }] },
          ],
        },
        {
          title: "Append [1, 0]",
          body: "Index 0 ≠ 1, so `[1, 0]` is appended: \"dcba\" + \"abcd\" is a palindrome.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 0: "found", 1: "found" },
              connectors: [{ from: 1, to: 0, label: "dcba + abcd", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "pair", value: "[1, 0]", state: "found" }, { name: "res", value: "[[0, 1], [1, 0]]", state: "new" }] },
          ],
        },
        {
          title: 'word "lls", cut 2: right "s"',
          body:
            "Now `word = \"lls\"`, cut after 2: `left = \"ll\"`, `right = \"s\"`.\n\nFirst rule: \"s\" **is** a palindrome, so look up `left[::-1]` = \"ll\" - not a word. Second rule: \"ll\" is also a palindrome, so look up `right[::-1]` = \"s\" - that one exists, at index 3.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left",
              chars: true,
              values: ["l", "l"],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "array",
              label: "right",
              chars: true,
              values: ["s"],
              states: { 0: "compare" },
            },
            {
              kind: "hash",
              label: "index lookups",
              entries: [
                { key: '"ll"', value: "not found", state: "muted" },
                { key: '"s"', value: "3", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "is_pal(right)", value: "yes" }, { name: "is_pal(left)", value: "yes" }] },
          ],
        },
        {
          title: "Second rule fires → append [3, 2]",
          body:
            "Because the left side is a palindrome, \"s\" can be glued **in front**: `[index[\"s\"], i] = [3, 2]`. Check: \"s\" + \"lls\" = \"slls\" ✓.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 2: "found", 3: "found" },
              connectors: [{ from: 3, to: 2, label: "s + lls", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "pair", value: "[3, 2]", state: "found" }, { name: "res", value: "[[0, 1], [1, 0], [3, 2]]", state: "new" }] },
          ],
        },
        {
          title: 'word "sssll", cut 2: left "ss"',
          body:
            "`word = \"sssll\"`, cut 2: `left = \"ss\"`, `right = \"sll\"`.\n\nFirst rule: \"sll\" is not a palindrome - skip. Second rule: \"ss\" is a palindrome, so look up `right[::-1]` = \"lls\" - found at index 2.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left",
              chars: true,
              values: ["s", "s"],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "array",
              label: "right",
              chars: true,
              values: ["s", "l", "l"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: '"abcd"', value: "0" },
                { key: '"dcba"', value: "1" },
                { key: '"lls"', value: "2", state: "found" },
                { key: '"s"', value: "3" },
                { key: '"sssll"', value: "4", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "is_pal(right)", value: "no", state: "muted" }, { name: "is_pal(left)", value: "yes" }] },
          ],
        },
        {
          title: "Append [2, 4]",
          body:
            "So `[index[\"lls\"], i] = [2, 4]` is appended: \"lls\" + \"sssll\" = \"llssssll\" ✓.\n\nThat is the whole idea: a pair is palindromic exactly when, at some cut, one side is a palindrome and the other side reversed is a word.",
          pseudoLine: 9,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why this is fast",
            text: "Each word has k+1 cuts, and each cut does O(k) palindrome work plus O(1) dictionary lookups: O(n · k²) instead of checking all n² pairs.",
          },
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 2: "found", 4: "found" },
              connectors: [{ from: 2, to: 4, label: "lls + sssll", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "res", value: "[[0, 1], [1, 0], [3, 2], [2, 4]]", state: "new" }] },
          ],
        },
        {
          title: "Return the four pairs",
          body:
            "After every word and every cut, `res` holds all valid pairs: **[[0, 1], [1, 0], [3, 2], [2, 4]]** (order may differ).\n\nNo pair was ever built by joining strings - each one came from a palindrome check plus one dictionary lookup.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[[0, 1], [1, 0], [3, 2], [2, 4]]", sub: "O(n · k²) time · O(n · k) space" },
          ],
        },
      ],
    },
    {
      id: "trie",
      name: "Trie of reversed words",
      tagline: "Insert every word backwards, marking palindromic remainders, then walk each word once.",
      time: "O(n · k²)",
      space: "O(n · k)",
      pseudocode: [
        "trie = {}",
        "for i, word in enumerate(words):",
        "    node = trie",
        "    for k from len(word)-1 down to 0:",
        "        if word[:k+1] is a palindrome:",
        "            node.pal.append(i)",
        "        node = node.child(word[k])       # create if missing",
        "    node.word = i",
        "    node.pal.append(i)",
        "res = []",
        "for i, word in enumerate(words):",
        "    node = trie",
        "    for k, c in enumerate(word):",
        "        if node.word exists, != i, and word[k:] is a palindrome:",
        "            res.append([i, node.word])",
        "        if c not in node: break",
        "        node = node[c]",
        "    if the walk finished:",
        "        for j in node.pal: res.append([i, j]) if j != i",
        "return res",
      ],
      code: `def palindrome_pairs(words):
    def is_pal(s):
        return s == s[::-1]
    trie = {}
    for i, word in enumerate(words):
        node = trie
        for k in range(len(word) - 1, -1, -1):
            if is_pal(word[:k + 1]):
                node.setdefault("pal", []).append(i)
            node = node.setdefault(word[k], {})
        node["word"] = i
        node.setdefault("pal", []).append(i)
    res = []
    for i, word in enumerate(words):
        node, ok = trie, True
        for k, c in enumerate(word):
            if "word" in node and node["word"] != i and is_pal(word[k:]):
                res.append([i, node["word"]])
            if c not in node:
                ok = False
                break
            node = node[c]
        if ok:
            res += [[i, j] for j in node.get("pal", []) if j != i]
    return res`,
      steps: [
        {
          title: "Grow a trie from reversed words",
          body:
            "The split approach was fast but re-checked palindromes over and over. A **trie** stores all reversed words character by character, so one walk can test every possible split of a word at once.\n\nAt the root the children are `d`, `a`, `s`, `l` - the last letters of the five words.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words (inserted backwards)",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              caption: "e.g. \"abcd\" is inserted as d → c → b → a",
            },
            {
              kind: "hash",
              label: "trie nodes (path → data)",
              entries: [
                { key: "root", value: "children: d · a · s · l" },
                { key: "d → c → b → a", value: "word = 0", state: "muted" },
                { key: "a → b → c → d", value: "word = 1", state: "muted" },
                { key: "s → l → l", value: "word = 2", state: "muted" },
                { key: "s", value: "word = 3", state: "muted" },
                { key: "l → l → s → s → s", value: "word = 4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Mark word ends",
          body:
            "After inserting a whole word, its final node records the word's index under `word`. So node `s` says `word = 3` and node `l → l → s → s → s` says `word = 4`.\n\nThese markers answer \"does a word end exactly here?\" during a later walk.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "trie nodes",
              entries: [
                { key: "root", value: "children: d · a · s · l" },
                { key: "s", value: "word = 3", state: "found" },
                { key: "s → l → l", value: "word = 2", state: "found" },
                { key: "l → l → s → s → s", value: "word = 4", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "word[index]", value: "the word that ends at this node" }] },
          ],
        },
        {
          title: 'Inserting "lls": node s gets pal [2]',
          body:
            "While inserting, we also record **palindromic remainders**. For \"lls\" (inserted as s → l → l), after consuming the final `s` the not-yet-inserted part is \"ll\" - a palindrome.\n\nSo word 2 joins the `pal` list of node `s`. Meaning: a query ending at `s` can be completed by \"lls\" with \"ll\" as the palindromic middle.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word 2",
              chars: true,
              values: ["l", "l", "s"],
              states: { 0: "active", 1: "active", 2: "compare" },
              caption: "insert from the end: s, then l, then l",
            },
            {
              kind: "hash",
              label: "trie nodes",
              entries: [
                { key: "s", value: "pal = [2]", state: "new" },
                { key: "s → l", value: "pal = [2]", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: 'is_pal("ll")', value: "yes → record 2", state: "found" }] },
          ],
        },
        {
          title: 'Inserting "sssll": node ll gets pal [4]',
          body:
            "Same scan for \"sssll\" (inserted as l → l → s → s → s). At node `l → l` the remaining part is \"sss\" - a palindrome - so 4 is recorded there.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word 4",
              chars: true,
              values: ["s", "s", "s", "l", "l"],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "compare" },
              caption: "insert from the end: l, l, s, s, s",
            },
            {
              kind: "hash",
              label: "trie nodes",
              entries: [
                { key: "s", value: "pal = [2]" },
                { key: "l → l", value: "pal = [4]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: 'is_pal("sss")', value: "yes → record 4", state: "found" }] },
          ],
        },
        {
          title: 'Node lls: remainder "ss" → pal [4]',
          body:
            "One step further down the same insertion: at node `l → l → s` the remaining part is \"ss\", also a palindrome, so 4 is recorded there too.\n\nThat is exactly the node a query \"lls\" will end on.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "trie nodes",
              entries: [
                { key: "s", value: "pal = [2]" },
                { key: "l → l", value: "pal = [4]" },
                { key: "l → l → s", value: "pal = [4]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: 'is_pal("ss")', value: "yes → record 4", state: "found" }] },
          ],
        },
        {
          title: 'Query "lls": walk l → ll → lls',
          body:
            "Now look up each word in the trie, one character at a time. For \"lls\": `l` exists (from \"sssll\"), then `l → l`, then `l → l → s`.\n\nThe pointer shows how much of the query has been consumed.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "query",
              chars: true,
              values: ["l", "l", "s"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "k", index: 2 }],
            },
            {
              kind: "hash",
              label: "path walked",
              entries: [
                { key: "l", value: "no word · pal = []" },
                { key: "l → l", value: "no word · pal = [4]" },
                { key: "l → l → s", value: "no word · pal = [4]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Check word ends along the way",
          body:
            "At every node the rule is: if a word ends here, and the rest of the query (`word[k:]`) is a palindrome, then query + that word is a palindrome.\n\nOn this path no node has a `word` marker, so nothing is added - the walk just continues. (If \"ll\" were a word, then at node `ll` the rest \"s\" is a palindrome and `[2, index(\"ll\")]` would be recorded.)",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "node l: word?", value: "no", state: "muted" },
                { name: "node ll: word?", value: "no", state: "muted" },
                { name: "node lls: word?", value: "no", state: "muted" },
              ],
            },
            { kind: "array", label: "query", chars: true, values: ["l", "l", "s"], states: { 0: "visited", 1: "visited", 2: "active" } },
          ],
        },
        {
          title: "Walk finished: pal [4] → [2, 4]",
          body:
            "The whole query was consumed and we stand on node `lls`, whose `pal` list holds 4. That means \"lls\" + \"sssll\" = \"llssssll\" is a palindrome - the recorded \"ss\" becomes the middle.\n\nAppend `[2, 4]`.",
          pseudoLine: 19,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "node lls",
              entries: [{ key: "pal", value: "[4]", state: "found" }],
            },
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["l", "l", "s", "s", "s", "s", "l", "l"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
              caption: "lls + sssll = llssssll",
            },
            { kind: "vars", items: [{ name: "res", value: "[[0, 1], [1, 0], [2, 4]]", state: "new" }] },
          ],
        },
        {
          title: 'Query "s": pal [2, 3], drop itself',
          body:
            "Querying \"s\" consumes its only character and lands on node `s`. Its `pal` list is `[2, 3]` - word 3 is the query itself - so only 2 survives.\n\nThat is the cleanup rule `if j != i`: a word can never pair with itself.",
          pseudoLine: 19,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "query",
              chars: true,
              values: ["s"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              indexLabels: [3],
            },
            {
              kind: "hash",
              label: "trie nodes",
              entries: [{ key: "s", value: "word = 3 · pal = [2, 3]", state: "active" }],
            },
            { kind: "vars", items: [{ name: "j != i", value: "3 != 3 → skip · 2 stays", state: "muted" }] },
          ],
        },
        {
          title: "Append [3, 2]",
          body:
            "Pairing the query with 2 gives \"s\" + \"lls\" = \"slls\" - a palindrome, with the `ll` that node `s` remembered as the middle.\n\n`res` grows to `[[0, 1], [1, 0], [2, 4], [3, 2]]`.",
          pseudoLine: 19,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "node s",
              entries: [{ key: "pal", value: "[2]", state: "found" }],
            },
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["s", "l", "l", "s"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "res", value: "[[0, 1], [1, 0], [2, 4], [3, 2]]", state: "new" }] },
          ],
        },
        {
          title: "Return all pairs",
          body:
            "Every word is inserted once and walked once, with O(k) work per character for the palindrome checks - O(n · k²) time and O(n · k) space, same bound as the split approach but without re-testing the same cuts.\n\nThe four pairs are **[[0, 1], [1, 0], [2, 4], [3, 2]]**.",
          pseudoLine: 20,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abcd", "dcba", "lls", "s", "sssll"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[[0, 1], [1, 0], [2, 4], [3, 2]]", sub: "trie · O(n · k²) time · O(n · k) space" },
          ],
        },
      ],
    },
  ],
};
