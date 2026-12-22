import type { Lesson } from "../../lib/types";

export const beforeAndAfterPuzzle: Lesson = {
  question: 1181,
  statement:
    "Given a list of `phrases`, merge two of them when the last word of one equals the first word of the other - the shared word is written once. Return every distinct merged phrase, sorted, and never merge a phrase with itself.",
  example: {
    input: 'phrases = ["writing code", "code rocks"]',
    output: '["writing code rocks"]',
    explanation: '"writing code" ends with "code", which starts "code rocks" → "writing code" + " rocks".',
  },
  tags: ["String", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "all-pairs",
      name: "Try every ordered pair",
      tagline: "For each pair, compare the last word of one with the first word of the other.",
      time: "O(n² · L)",
      space: "O(r · L)",
      pseudocode: [
        "results = set()",
        "for i in 0..n-1:",
        "    for j in 0..n-1:",
        "        if i == j: continue",
        "        head = first word of phrases[i]",
        "        tail = last word of phrases[j]",
        "        if head == tail:",
        "            results.add(phrases[j] + phrases[i][len(head):])",
        "return sorted(results)",
      ],
      code: `def before_and_after(phrases):
    results = set()
    for i in range(len(phrases)):
        for j in range(len(phrases)):
            if i == j:
                continue
            head = phrases[i].split()[0]
            tail = phrases[j].split()[-1]
            if head == tail:
                results.add(phrases[j] + phrases[i][len(head):])
    return sorted(results)`,
      steps: [
        {
          title: "Four ordered pairs to check",
          body:
            "A before/after string glues `phrases[j]` in front of `phrases[i]`, overlapping the word that ends the first and starts the second. With 2 phrases there are 2 × 2 = 4 ordered pairs.\n\n`results` is a set, so duplicates collapse - and we sort at the end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "ordered pairs", value: "4" },
                { name: "results", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: head = 'writing'",
          body:
            'Take the FIRST word of `phrases[0] = "writing code"`: split on spaces → `["writing", "code"]`, so `head = "writing"`.\n\n`head` is the word that must match some phrase\'s last word.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "head", value: '"writing"' }] },
          ],
        },
        {
          title: "j = 0: same phrase → skip",
          body:
            "`i == j` would glue a phrase to itself, which the puzzle forbids, so `continue` jumps to the next `j`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "(0, 0)" },
                { name: "action", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "j = 1: tail = 'rocks'",
          body:
            'Now `phrases[1] = "code rocks"`. Its LAST word is `tail = "rocks"` - the candidate that could sit before `head`.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "head", value: '"writing"' },
                { name: "tail", value: '"rocks"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "'writing' ≠ 'rocks' → nothing",
          body:
            "Compare the words: they differ, so there is no overlap and nothing is added. `results` stays empty.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "head", value: '"writing"' },
                { name: "tail", value: '"rocks"' },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
            { kind: "hash", label: "results", entries: [], emptyHint: "no matches yet" },
          ],
        },
        {
          title: "i = 1: head = 'code'",
          body: 'Next `i`: `phrases[1] = "code rocks"` → first word `head = "code"`.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "head", value: '"code"' }] },
          ],
        },
        {
          title: "j = 0: tail = 'code'",
          body: 'For `j = 0`, `phrases[0] = "writing code"` ends with `tail = "code"`.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "head", value: '"code"' },
                { name: "tail", value: '"code"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "'code' == 'code' → match",
          body:
            "The words are equal: `phrases[0]` can sit in front of `phrases[1]`. The match is the green light for the next line.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "code", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "head", value: '"code"' },
                { name: "tail", value: '"code"' },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Glue: 'writing code' + ' rocks'",
          body:
            '`phrases[j]` is kept whole; from `phrases[i]` we drop the shared word: `phrases[i][len("code"):] = " rocks"`.\n\n`"writing code" + " rocks" = "writing code rocks"` lands in `results`.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "phrases[0]", value: '"writing code"' },
                { name: "phrases[1][4:]", value: '" rocks"' },
                { name: "result", value: '"writing code rocks"', state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "results",
              entries: [{ key: "writing code rocks", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "j = 1: self-pair skipped again",
          body:
            "The last pair is `(1, 1)` - `i == j` - so it is skipped too. All 4 ordered pairs are done.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 1: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "(1, 1)" },
                { name: "action", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the sorted set",
          body: 'Only one string was produced, so `sorted(results)` is `["writing code rocks"]`.',
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["writing code rocks"]',
              sub: "O(n² · L) time · O(r · L) space",
            },
          ],
        },
      ],
    },
    {
      id: "last-word-index",
      name: "Index by last word",
      tagline: "Store every phrase under its last word, then each first word is a single lookup.",
      time: "O(n · L + r log r)",
      space: "O(n + r · L)",
      pseudocode: [
        "lookup = {}",
        "for i, phrase in enumerate(phrases):",
        "    last = last word of phrase",
        "    lookup[last].append(i)",
        "results = set()",
        "for i, phrase in enumerate(phrases):",
        "    first = first word of phrase",
        "    for j in lookup.get(first, []):",
        "        if j == i: continue",
        "        results.add(phrases[j] + phrase[len(first):])",
        "return sorted(results)",
      ],
      code: `def before_and_after(phrases):
    lookup = {}
    for i, phrase in enumerate(phrases):
        cut = phrase.rfind(' ')
        last = phrase if cut == -1 else phrase[cut + 1:]
        lookup.setdefault(last, []).append(i)
    results = set()
    for i, phrase in enumerate(phrases):
        cut = phrase.find(' ')
        first = phrase if cut == -1 else phrase[:cut]
        for j in lookup.get(first, []):
            if j == i:
                continue
            results.add(phrases[j] + phrase[len(first):])
    return sorted(results)`,
      steps: [
        {
          title: "Group phrases by their last word",
          body:
            "The brute force compared every pair. Flip it: store each phrase under its LAST word, then any first word is answered by one lookup instead of a scan.\n\n`lookup` starts empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "phrases", values: ["writing code", "code rocks"] },
            { kind: "hash", label: "lookup", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "phrases", value: "2" }] },
          ],
        },
        {
          title: "Phrase 0 ends with 'code'",
          body:
            "`\"writing code\".rfind(' ')` finds the last space at index 7, so the last word is `phrase[8:] = \"code\"`.\n\nCompute the word first - store it next.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "rfind(' ')", value: "7" },
                { name: "last", value: '"code"', state: "active" },
              ],
            },
            { kind: "hash", label: "lookup", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "lookup['code'] = [0]",
          body:
            "Append phrase 0 under its last word. The list holds every phrase that ENDS with `code`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "visited" },
            },
            { kind: "hash", label: "lookup", entries: [{ key: "code", value: "[0]", state: "new" }] },
          ],
        },
        {
          title: "Phrase 1 ends with 'rocks'",
          body: "`\"code rocks\".rfind(' ') = 4` → `last = \"rocks\"`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "lookup", entries: [{ key: "code", value: "[0]" }] },
            {
              kind: "vars",
              items: [
                { name: "rfind(' ')", value: "4" },
                { name: "last", value: '"rocks"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "lookup['rocks'] = [1]",
          body: "Now the map knows both endings: `code → [0]` and `rocks → [1]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "code", value: "[0]" },
                { key: "rocks", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: first = 'writing'",
          body: "`\"writing code\".find(' ') = 7` → the first word is `phrase[:7] = \"writing\"`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "find(' ')", value: "7" },
                { name: "first", value: '"writing"', state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "code", value: "[0]" },
                { key: "rocks", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "lookup.get('writing') = [] → nothing",
          body:
            "No phrase ends with `writing`, so this phrase has no partner and the inner loop body never runs.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "code", value: "[0]", state: "muted" },
                { key: "rocks", value: "[1]", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lookup.get('writing')", value: "[]" },
                { name: "candidates", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1: first = 'code'",
          body: "`\"code rocks\".find(' ') = 4` → `first = \"code\"`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "find(' ')", value: "4" },
                { name: "first", value: '"code"', state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "code", value: "[0]" },
                { key: "rocks", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "lookup['code'] = [0] → j = 0",
          body:
            "One lookup returns the only phrase ending in `code`: index 0. Since `j = 0 ≠ i = 1`, the pair is allowed.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "code", value: "[0]", state: "found" },
                { key: "rocks", value: "[1]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0", state: "found" },
                { name: "j == i?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Glue: 'writing code' + ' rocks'",
          body:
            "`phrases[0] + phrase[len(\"code\"):]` = `\"writing code\" + \" rocks\"` = `\"writing code rocks\"`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "phrases[0]", value: '"writing code"' },
                { name: "phrase[4:]", value: '" rocks"' },
                { name: "result", value: '"writing code rocks"', state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "results",
              entries: [{ key: "writing code rocks", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "Return sorted",
          body:
            'One match, no duplicates: `["writing code rocks"]`. The map made every candidate search O(1) instead of O(n).',
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["writing code rocks"]',
              sub: "O(n · L + r log r) time",
            },
          ],
        },
      ],
    },
    {
      id: "first-last-maps",
      name: "First and last word maps",
      tagline: "Build both maps, intersect the shared words, and join the phrases on each side.",
      time: "O(n · L + r log r)",
      space: "O(n + r · L)",
      pseudocode: [
        "firsts, lasts = {}, {}",
        "for i, phrase in enumerate(phrases):",
        "    words = phrase.split()",
        "    firsts[words[0]].append(i)",
        "    lasts[words[-1]].append(i)",
        "results = set()",
        "for word in firsts.keys() & lasts.keys():",
        "    for i in lasts[word]:",
        "        for j in firsts[word]:",
        "            if i != j:",
        "                results.add(phrases[i] + phrases[j][len(word):])",
        "return sorted(results)",
      ],
      code: `def before_and_after(phrases):
    firsts, lasts = {}, {}
    for i, phrase in enumerate(phrases):
        words = phrase.split()
        firsts.setdefault(words[0], []).append(i)
        lasts.setdefault(words[-1], []).append(i)
    results = set()
    for word in firsts.keys() & lasts.keys():
        for i in lasts[word]:
            for j in firsts[word]:
                if i != j:
                    results.add(phrases[i] + phrases[j][len(word):])
    return sorted(results)`,
      steps: [
        {
          title: "Two maps, one pass",
          body:
            "Index every phrase twice: under its FIRST word and under its LAST word. Then a shared word joins the two lists directly - no pair scan.\n\n`firsts` and `lasts` start empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "phrases", values: ["writing code", "code rocks"] },
            { kind: "hash", label: "firsts", entries: [], emptyHint: "empty" },
            { kind: "hash", label: "lasts", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Phrase 0 → ['writing', 'code']",
          body:
            "`phrase.split()` gives the words; we only ever need the first and the last.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "words", value: '["writing", "code"]' }] },
          ],
        },
        {
          title: "Record phrase 0 in both maps",
          body:
            'Line 5 adds 0 under the first word: `firsts["writing"] = [0]`. Line 6 adds it under the last word: `lasts["code"] = [0]`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "firsts",
              entries: [{ key: "writing", value: "[0]", state: "new" }],
            },
            {
              kind: "hash",
              label: "lasts",
              entries: [{ key: "code", value: "[0]", state: "new" }],
            },
          ],
        },
        {
          title: "Phrase 1 → ['code', 'rocks']",
          body: "Same split for the second phrase.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "words", value: '["code", "rocks"]' }] },
          ],
        },
        {
          title: "Record phrase 1 in both maps",
          body: '`firsts["code"] = [1]` and `lasts["rocks"] = [1]`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "firsts",
              entries: [
                { key: "writing", value: "[0]" },
                { key: "code", value: "[1]", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "lasts",
              entries: [
                { key: "code", value: "[0]" },
                { key: "rocks", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Shared words: {code}",
          body:
            "Only words in BOTH maps can join something: `{writing, code} ∩ {code, rocks} = {code}`.\n\n`writing` starts phrases but ends none; `rocks` ends phrases but starts none.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "firsts keys", value: "{writing, code}" },
                { name: "lasts keys", value: "{code, rocks}" },
                { name: "shared", value: "{code}", state: "found" },
              ],
            },
          ],
        },
        {
          title: "word = 'code': left side i = 0",
          body:
            '`lasts["code"] = [0]` - phrase 0 (`"writing code"`) ends with the shared word, so it goes first.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "lasts",
              entries: [
                { key: "code", value: "[0]", state: "found" },
                { key: "rocks", value: "[1]" },
              ],
            },
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "active", 1: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "right side j = 1",
          body:
            '`firsts["code"] = [1]` - phrase 1 (`"code rocks"`) starts with it. Pair (0, 1) has `i ≠ j`, so it is allowed.',
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "firsts",
              entries: [
                { key: "writing", value: "[0]" },
                { key: "code", value: "[1]", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "phrases",
              values: ["writing code", "code rocks"],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "code", tone: "mint" }],
            },
          ],
        },
        {
          title: "Glue: 'writing code' + ' rocks'",
          body:
            '`phrases[i] + phrases[j][len(word):]` = `"writing code" + " rocks"` = `"writing code rocks"`.',
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "phrases[0]", value: '"writing code"' },
                { name: "phrases[1][4:]", value: '" rocks"' },
                { name: "result", value: '"writing code rocks"', state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "results",
              entries: [{ key: "writing code rocks", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "Return sorted",
          body:
            '`sorted(results)` → `["writing code rocks"]`. Building both maps is O(n · L), and each result is produced exactly once.',
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["writing code rocks"]',
              sub: "O(n · L + r log r) time",
            },
          ],
        },
      ],
    },
  ],
};
