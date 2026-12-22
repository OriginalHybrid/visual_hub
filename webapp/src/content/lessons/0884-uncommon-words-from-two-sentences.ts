import type { Lesson } from "../../lib/types";

export const uncommonWordsFromTwoSentences: Lesson = {
  question: 884,
  statement:
    "A word is uncommon if it appears exactly once in one sentence and not at all in the other. Given two sentences `s1` and `s2`, return all uncommon words in any order.",
  example: {
    input: 's1 = "this apple is sweet", s2 = "this apple is sour"',
    output: '["sweet", "sour"]',
    explanation: '"sweet" and "sour" each appear once and only in their own sentence.',
  },
  tags: ["Hash Table", "String", "Counting"],
  approaches: [
    {
      id: "scan-and-count",
      name: "Scan and count",
      tagline: "For every word, rescan the whole list and keep only words seen exactly once.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "words = s1.split() + s2.split()",
        "result = []",
        "for word in words:",
        "    count = 0",
        "    for other in words:",
        "        if other == word:",
        "            count += 1",
        "    if count == 1 and word not in result:",
        "        result.append(word)",
        "return result",
      ],
      code: `def uncommon_from_sentences(s1, s2):
    words = s1.split() + s2.split()
    result = []
    for word in words:
        count = 0
        for other in words:
            if other == word:
                count += 1
        if count == 1 and word not in result:
            result.append(word)
    return result`,
      steps: [
        {
          title: "Split both sentences",
          body:
            "`s1.split()` gives `[this, apple, is, sweet]` and `s2.split()` gives `[this, apple, is, sour]`. Joining them makes one list of **8 words**.\n\nEvery word is now judged by how many times it appears in this combined list.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["this", "apple", "is", "sweet", "this", "apple", "is", "sour"],
            },
            {
              kind: "vars",
              items: [
                { name: "s1 words", value: "4" },
                { name: "s2 words", value: "4" },
                { name: "total", value: "8" },
              ],
            },
          ],
        },
        {
          title: 'Count "this": 1 + 1 = 2',
          body:
            "Scan the list for `'this'`: it matches at index 0 and index 4, so the tally is `count = 2`.\n\nBoth matching cells are highlighted and the map records the total - the count is complete before any decision.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["this", "apple", "is", "sweet", "this", "apple", "is", "sour"],
              states: { 0: "compare", 4: "compare" },
            },
            { kind: "hash", label: "counts so far", entries: [{ key: "this", value: "2", state: "found" }] },
            { kind: "calc", label: 'count("this")', left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: '2 ≠ 1 → skip "this"',
          body:
            "The filter needs `count == 1`, and 2 fails it. `'this'` is not uncommon, so nothing is appended.\n\nIts cells fade out and the map row turns muted.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["this", "apple", "is", "sweet", "this", "apple", "is", "sour"],
              states: { 0: "muted", 4: "muted" },
            },
            { kind: "hash", label: "counts so far", entries: [{ key: "this", value: "2", state: "muted" }] },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: 'Count "apple": 1 + 1 = 2',
          body:
            "`'apple'` also appears in both sentences - index 1 in s1 and index 5 in s2 - so its count is 2 as well.\n\n`'is'` (indices 2 and 6) would give the same total.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["this", "apple", "is", "sweet", "this", "apple", "is", "sour"],
              states: { 0: "muted", 4: "muted", 1: "compare", 5: "compare", 2: "muted", 6: "muted" },
            },
            {
              kind: "hash",
              label: "counts so far",
              entries: [
                { key: "this", value: "2", state: "muted" },
                { key: "apple", value: "2", state: "found" },
                { key: "is", value: "2", state: "muted" },
              ],
            },
            { kind: "calc", label: 'count("apple")', left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: '2 ≠ 1 → skip "apple"',
          body: "The count is 2 again, so the condition fails and `'apple'` is skipped. `result` is still empty.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["this", "apple", "is", "sweet", "this", "apple", "is", "sour"],
              states: { 0: "muted", 4: "muted", 1: "muted", 5: "muted", 2: "muted", 6: "muted" },
            },
            {
              kind: "hash",
              label: "counts so far",
              entries: [
                { key: "this", value: "2", state: "muted" },
                { key: "apple", value: "2", state: "muted" },
                { key: "is", value: "2", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: 'Count "sweet": 1 + 0 = 1',
          body:
            "`'sweet'` appears once in s1 (index 3) and never in s2: `1 + 0 = 1`.\n\nThis is the first word with exactly one occurrence.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["this", "apple", "is", "sweet", "this", "apple", "is", "sour"],
              states: { 3: "compare" },
            },
            {
              kind: "hash",
              label: "counts so far",
              entries: [
                { key: "this", value: "2", state: "muted" },
                { key: "apple", value: "2", state: "muted" },
                { key: "is", value: "2", state: "muted" },
                { key: "sweet", value: "1", state: "found" },
              ],
            },
            { kind: "calc", label: 'count("sweet")', left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "count = 1 and new → append",
          body:
            "Both parts of the filter hold: `count == 1` and `'sweet' not in result`. Append it.\n\n`result` becomes `['sweet']`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["this", "apple", "is", "sweet", "this", "apple", "is", "sour"],
              states: { 3: "found" },
            },
            { kind: "hash", label: "result", entries: [{ key: "sweet", value: "kept", state: "found" }] },
            { kind: "vars", items: [{ name: "result", value: "['sweet']" }] },
          ],
        },
        {
          title: 'Count "sour": 0 + 1 = 1',
          body:
            "`'sour'` appears only in s2 (index 7): `0 + 1 = 1`.\n\nOne occurrence again - the same filter can now pass it.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["this", "apple", "is", "sweet", "this", "apple", "is", "sour"],
              states: { 3: "found", 7: "compare" },
            },
            {
              kind: "hash",
              label: "counts so far",
              entries: [
                { key: "this", value: "2", state: "muted" },
                { key: "apple", value: "2", state: "muted" },
                { key: "is", value: "2", state: "muted" },
                { key: "sweet", value: "1", state: "found" },
                { key: "sour", value: "1", state: "found" },
              ],
            },
            { kind: "calc", label: 'count("sour")', left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: 'Append "sour" too',
          body:
            "The count is 1 and `'sour'` is not in `result` yet, so it is appended: `result = ['sweet', 'sour']`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["this", "apple", "is", "sweet", "this", "apple", "is", "sour"],
              states: { 3: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "['sweet', 'sour']" }] },
          ],
        },
        {
          title: "Return both singletons",
          body:
            "Every word was counted; only `sweet` and `sour` appeared exactly once. Each of the 8 words rescanned all 8 words, so the work is O(n²).",
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "The waste",
            text: "The inner scan recomputes the same totals again and again. Counting once into a map removes the whole inner loop.",
          },
          visual: [
            {
              kind: "hash",
              label: "final counts",
              entries: [
                { key: "this", value: "2", state: "muted" },
                { key: "apple", value: "2", state: "muted" },
                { key: "is", value: "2", state: "muted" },
                { key: "sweet", value: "1", state: "found" },
                { key: "sour", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '["sweet", "sour"]', sub: "the two words seen exactly once" },
          ],
        },
      ],
    },
    {
      id: "two-count-maps",
      name: "Count each sentence separately",
      tagline: "Tally s1 and s2 into two maps, then keep words that are a singleton in one and absent from the other.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "c1 = Counter(s1.split())",
        "c2 = Counter(s2.split())",
        "result = []",
        "for word in c1:",
        "    if c1[word] == 1 and word not in c2:",
        "        result.append(word)",
        "for word in c2:",
        "    if c2[word] == 1 and word not in c1:",
        "        result.append(word)",
        "return result",
      ],
      code: `from collections import Counter

def uncommon_from_sentences(s1, s2):
    c1 = Counter(s1.split())
    c2 = Counter(s2.split())
    result = []
    for word in c1:
        if c1[word] == 1 and word not in c2:
            result.append(word)
    for word in c2:
        if c2[word] == 1 and word not in c1:
            result.append(word)
    return result`,
      steps: [
        {
          title: "Count s1 → c1",
          body:
            "`Counter(s1.split())` tallies the first sentence. Each of its four words appears once, so every value is 1.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s1",
              values: ["this", "apple", "is", "sweet"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "c1",
              entries: [
                { key: "this", value: "1", state: "new" },
                { key: "apple", value: "1", state: "new" },
                { key: "is", value: "1", state: "new" },
                { key: "sweet", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count s2 → c2",
          body:
            "The same tally for s2. Now a word can be checked against **both** sentences with two O(1) lookups.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s2",
              values: ["this", "apple", "is", "sour"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "c2",
              entries: [
                { key: "this", value: "1", state: "new" },
                { key: "apple", value: "1", state: "new" },
                { key: "is", value: "1", state: "new" },
                { key: "sour", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: '"this": 1 in c1, but present in c2',
          body:
            "Read the two facts the `if` needs. `c1['this'] == 1` is **true**, but `'this' in c2` is **also true** - the word lives in both sentences.\n\nIt cannot be uncommon, so it is skipped.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "c1", entries: [{ key: "this", value: "1", state: "found" }] },
            { kind: "hash", label: "c2", entries: [{ key: "this", value: "1", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "c1[this]", value: "1" },
                { name: "this in c2", value: "yes" },
              ],
            },
          ],
        },
        {
          title: '"apple": the same two facts',
          body:
            "`c1['apple'] == 1` is true and `'apple'` is in c2, so it is skipped as well.\n\n`'is'` behaves identically - both sentences contain it once.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "c1", entries: [{ key: "apple", value: "1", state: "found" }] },
            { kind: "hash", label: "c2", entries: [{ key: "apple", value: "1", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "c1[apple]", value: "1" },
                { name: "apple in c2", value: "yes" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: '"sweet": 1 in c1, absent from c2',
          body:
            "`c1['sweet'] == 1` is true and `'sweet' not in c2` is **true** - c2 only has this, apple, is and sour.\n\nBoth conditions pass, so the append line will run.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "c1", entries: [{ key: "sweet", value: "1", state: "found" }] },
            {
              kind: "hash",
              label: "c2",
              entries: [
                { key: "this", value: "1", state: "muted" },
                { key: "apple", value: "1", state: "muted" },
                { key: "is", value: "1", state: "muted" },
                { key: "sour", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c1[sweet]", value: "1" },
                { name: "sweet in c2", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Append sweet",
          body: "Both conditions held, so `result.append('sweet')` runs: `result = ['sweet']`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "vars", items: [{ name: "result", value: "['sweet']" }] }],
        },
        {
          title: '"sour": 1 in c2, absent from c1',
          body:
            "The second loop checks the mirror image. `c2['sour'] == 1` is true, and `'sour'` is not in c1.\n\nBoth conditions pass again.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "c2", entries: [{ key: "sour", value: "1", state: "found" }] },
            {
              kind: "hash",
              label: "c1",
              entries: [
                { key: "this", value: "1", state: "muted" },
                { key: "apple", value: "1", state: "muted" },
                { key: "is", value: "1", state: "muted" },
                { key: "sweet", value: "1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c2[sour]", value: "1" },
                { name: "sour in c1", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Append sour",
          body: "`result` becomes `['sweet', 'sour']` - the same answer, found from two separate maps.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "vars", items: [{ name: "result", value: "['sweet', 'sour']" }] }],
        },
        {
          title: "Return the result",
          body:
            "Each sentence is counted once and each word is looked up once, so the work is linear in the total number of words.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: '["sweet", "sour"]', sub: "O(m + n) time · O(m + n) space" },
          ],
        },
      ],
    },
    {
      id: "one-counter",
      name: "One combined Counter",
      tagline: "Count both sentences into a single map - a word is uncommon exactly when its total is 1.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "count = Counter(s1.split())",
        "count += Counter(s2.split())",
        "result = []",
        "for word in count:",
        "    if count[word] == 1:",
        "        result.append(word)",
        "return result",
      ],
      code: `from collections import Counter

def uncommon_from_sentences(s1, s2):
    count = Counter(s1.split())
    count += Counter(s2.split())
    return [word for word in count if count[word] == 1]`,
      steps: [
        {
          title: "Count s1 first",
          body:
            "Start a `Counter` from the first sentence: each word maps to how many times it appeared there.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s1",
              values: ["this", "apple", "is", "sweet"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "this", value: "1", state: "new" },
                { key: "apple", value: "1", state: "new" },
                { key: "is", value: "1", state: "new" },
                { key: "sweet", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add s2's counts on top",
          body:
            "`count += Counter(s2.split())` adds the two tallies key by key: `this`, `apple` and `is` become 2, while `sweet` and `sour` stay at 1.\n\nNothing is filtered yet - this step only finishes the totals.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "count (combined)",
              entries: [
                { key: "this", value: "2", state: "active" },
                { key: "apple", value: "2", state: "active" },
                { key: "is", value: "2", state: "active" },
                { key: "sweet", value: "1", state: "found" },
                { key: "sour", value: "1", state: "found" },
              ],
            },
            { kind: "calc", label: "this", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "this: 2 ≠ 1 → drop",
          body:
            "The filter keeps a word only if `count[word] == 1`. For `this` the map says 2, so it is dropped.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "count", entries: [{ key: "this", value: "2", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "count[this]", value: "2" },
                { name: "keep?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "apple and is: also 2 → drop",
          body:
            "Both words appeared in each sentence, so both totals are 2. Neither can be uncommon.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "apple", value: "2", state: "active" },
                { key: "is", value: "2", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count[apple]", value: "2" },
                { name: "count[is]", value: "2" },
                { name: "keep?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "sweet: 1 → keep",
          body: "`count['sweet'] == 1`, so it enters the result: `['sweet']`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "count", entries: [{ key: "sweet", value: "1", state: "found" }] },
            { kind: "vars", items: [{ name: "result", value: "['sweet']" }] },
          ],
        },
        {
          title: "sour: 1 → keep",
          body: "`count['sour'] == 1` too: `result = ['sweet', 'sour']`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "count", entries: [{ key: "sour", value: "1", state: "found" }] },
            { kind: "vars", items: [{ name: "result", value: "['sweet', 'sour']" }] },
          ],
        },
        {
          title: "Return the list",
          body:
            "One counting pass plus one filtering pass: O(m + n) time. The map holds at most m + n distinct words.",
          pseudoLine: 7,
          codeLine: 6,
          visual: [
            { kind: "answer", label: "return", value: '["sweet", "sour"]', sub: "O(m + n) time · O(m + n) space" },
          ],
        },
      ],
    },
  ],
};
