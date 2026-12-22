import type { Lesson } from "../../lib/types";

export const indexPairsOfAString: Lesson = {
  question: 1065,
  statement:
    "Given a string `text` and a list of strings `words`, return every pair `[i, j]` such that the substring `text[i..j]` (inclusive) equals one of the words. Return the pairs sorted by `i`, then by `j`.",
  example: {
    input: 'text = "thestoryofleetcodeandme", words = ["story", "fleet", "leetcode"]',
    output: "[[3, 7], [9, 13], [10, 17]]",
    explanation:
      '"story" occupies 3..7, "fleet" 9..13 and "leetcode" 10..17 - the last two overlap, and each word is matched independently.',
  },
  tags: ["String", "Trie"],
  approaches: [
    {
      id: "find-each-word",
      name: "Brute force with find",
      tagline: "For each word, ask the string where it appears and repeat from the next position.",
      time: "O(w · m · L + k log k)",
      space: "O(k)",
      pseudocode: [
        "pairs = []",
        "for word in words:",
        "    start = text.find(word)",
        "    while start != -1:",
        "        pairs.append([start, start + len(word) - 1])",
        "        start = text.find(word, start + 1)",
        "pairs.sort()",
        "return pairs",
      ],
      code: `def index_pairs(text, words):
    pairs = []
    for word in words:
        start = text.find(word)
        while start != -1:
            pairs.append([start, start + len(word) - 1])
            start = text.find(word, start + 1)
    pairs.sort()
    return pairs`,
      steps: [
        {
          title: "Search each word separately",
          body:
            "`str.find(word)` answers one question: where does this word start? It returns the first index or `-1`. To catch every occurrence - words may overlap - search again from `start + 1` until it returns -1.\n\n`text` is 23 characters and `words` has 3 entries, so this little loop runs once per word.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
            },
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: "story", value: "queued" },
                { key: "fleet", value: "queued" },
                { key: "leetcode", value: "queued" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "[]" }] },
          ],
        },
        {
          title: "story: find → 3",
          body:
            "The first occurrence of `story` starts at index 3. The window marks the five cells the word covers - no pair is recorded yet, this step only computed where the match starts.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 3: "active", 4: "active", 5: "active", 6: "active", 7: "active" },
              pointers: [{ name: "start", index: 3 }],
              window: { from: 3, to: 7 },
            },
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: "story", value: "searching", state: "active" },
                { key: "fleet", value: "queued" },
                { key: "leetcode", value: "queued" },
              ],
            },
          ],
        },
        {
          title: "Record [3, 7]",
          body:
            "Turn the start into a pair: the end is `start + len(word) - 1`. Compute it explicitly: `3 + 5 - 1 = 7`, so append `[3, 7]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
              pointers: [{ name: "start", index: 3, tone: "mint" }],
              window: { from: 3, to: 7 },
            },
            { kind: "calc", left: "3 + 5", op: "−", right: "1", result: "7" },
            { kind: "vars", items: [{ name: "pairs", value: "[[3, 7]]" }] },
          ],
        },
        {
          title: "Search story again from 4",
          body:
            "The while loop repeats with `start + 1 = 4`. `text.find('story', 4)` returns -1 - there is no second occurrence - so the loop ends and the next word takes over.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
              pointers: [{ name: "next search", index: 4, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "find from 4", value: "−1", state: "muted" },
                { name: "pairs", value: "[[3, 7]]" },
              ],
            },
          ],
        },
        {
          title: "fleet: 9 → [9, 13]",
          body:
            "`fleet` starts at 9. Computing the end: `9 + 5 - 1 = 13`, so `[9, 13]` joins the list.\n\nSearching again from 10 returns -1, so this word is done too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 9: "found", 10: "found", 11: "found", 12: "found", 13: "found" },
              pointers: [{ name: "start", index: 9, tone: "mint" }],
              window: { from: 9, to: 13 },
            },
            { kind: "calc", left: "9 + 5", op: "−", right: "1", result: "13" },
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: "story", value: "done", state: "found" },
                { key: "fleet", value: "done", state: "found" },
                { key: "leetcode", value: "queued" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "[[3, 7], [9, 13]]" }] },
          ],
        },
        {
          title: "leetcode: 10 → [10, 17]",
          body:
            "`leetcode` starts at 10 and is 8 characters long: `10 + 8 - 1 = 17`.\n\nIt **overlaps** `fleet` - the cell at 10 is used by both - but independent searches do not care. Searching again from 11 returns -1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 9: "visited", 10: "found", 11: "found", 12: "found", 13: "found", 14: "found", 15: "found", 16: "found", 17: "found" },
              pointers: [{ name: "start", index: 10, tone: "mint" }],
              window: { from: 10, to: 17 },
            },
            { kind: "calc", left: "10 + 8", op: "−", right: "1", result: "17" },
            { kind: "vars", items: [{ name: "pairs", value: "[[3, 7], [9, 13], [10, 17]]" }] },
          ],
        },
        {
          title: "Sort the pairs",
          body:
            "The pairs were collected in **word order**, not text order. Here that happens to be sorted already, but with `words = ['leetcode', 'story', 'fleet']` the list would arrive as `[[10, 17], [3, 7], [9, 13]]` - the sort fixes that.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "collected", value: "[[3, 7], [9, 13], [10, 17]]" },
                { name: "after sort", value: "[[3, 7], [9, 13], [10, 17]]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return all pairs",
          body:
            "Return the sorted list.\n\nThe cost is dominated by the searches: every word is scanned across the whole text - O(w · m · L) worst case (w words, m = len(text), L = longest word) - plus O(k log k) for sorting k pairs.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "[[3, 7], [9, 13], [10, 17]]", sub: "3 matches · O(w · m · L)" },
          ],
        },
      ],
    },
    {
      id: "slide-by-length",
      name: "Sliding window by length",
      tagline: "Bucket the words by length, then slide a window of each length over the text and test set membership.",
      time: "O(m · d · L + k log k)",
      space: "O(w · L)",
      pseudocode: [
        "by_length = {}          # word length -> set of words",
        "for word in words:",
        "    by_length[len(word)].add(word)",
        "pairs = []",
        "for length, group in by_length.items():",
        "    for i in range(len(text) - length + 1):",
        "        if text[i:i+length] in group:",
        "            pairs.append([i, i + length - 1])",
        "pairs.sort()",
        "return pairs",
      ],
      code: `def index_pairs(text, words):
    by_length = {}
    for word in words:
        by_length.setdefault(len(word), set()).add(word)
    pairs = []
    for length, group in by_length.items():
        for i in range(len(text) - length + 1):
            if text[i:i + length] in group:
                pairs.append([i, i + length - 1])
    pairs.sort()
    return pairs`,
      steps: [
        {
          title: "Group the words by length",
          body:
            "Reverse the loop: instead of chasing each word through the text, walk the text once per length and ask *is this substring a word?* A window of length `L` can only match words of length `L`, so bucket the words first - the lookup becomes one set test.\n\nHere the buckets are `{5: {story, fleet}, 8: {leetcode}}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "by_length",
              entries: [
                { key: "5", value: "{story, fleet}" },
                { key: "8", value: "{leetcode}" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct lengths", value: "2" }, { name: "pairs", value: "[]" }] },
          ],
        },
        {
          title: "length 5, i = 0: thest → miss",
          body:
            "Slide a 5-wide window from index 0. Compute the slice first: `text[0:5]` is `t h e s t`, i.e. `thest`. Then test membership in the length-5 bucket - it is neither `story` nor `fleet`, so nothing is recorded.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "group (length 5)",
              entries: [
                { key: "story", value: "word" },
                { key: "fleet", value: "word" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "text[0:5]", value: "thest" },
                { name: "in group?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 3: story → hit",
          body:
            "Three slides later the window is `text[3:8]` = `story` - exactly a word in the bucket. Append `[i, i + length - 1] = [3, 7]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
              pointers: [{ name: "i", index: 3, tone: "mint" }],
              window: { from: 3, to: 7 },
            },
            { kind: "calc", left: "3 + 5", op: "−", right: "1", result: "7" },
            { kind: "vars", items: [{ name: "pairs", value: "[[3, 7]]" }] },
          ],
        },
        {
          title: "i = 9: fleet → hit",
          body:
            "`text[9:14]` = `fleet` is in the same bucket, so record `[9, 13]` with `9 + 5 - 1 = 13`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 9: "found", 10: "found", 11: "found", 12: "found", 13: "found" },
              pointers: [{ name: "i", index: 9, tone: "mint" }],
              window: { from: 9, to: 13 },
            },
            { kind: "calc", left: "9 + 5", op: "−", right: "1", result: "13" },
            { kind: "vars", items: [{ name: "pairs", value: "[[3, 7], [9, 13]]" }] },
          ],
        },
        {
          title: "length 8, i = 10: leetcode → hit",
          body:
            "The length-8 bucket holds one word. The window `text[10:18]` = `leetcode` matches it, giving `[10, 17]`.\n\nEvery window was compared once per distinct length - no word was re-scanned character by character.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 3: "visited", 7: "visited", 9: "visited", 13: "visited", 10: "found", 11: "found", 12: "found", 14: "found", 15: "found", 16: "found", 17: "found" },
              pointers: [{ name: "i", index: 10, tone: "mint" }],
              window: { from: 10, to: 17 },
            },
            { kind: "calc", left: "10 + 8", op: "−", right: "1", result: "17" },
            { kind: "vars", items: [{ name: "pairs", value: "[[3, 7], [9, 13], [10, 17]]" }] },
          ],
        },
        {
          title: "Sort and return",
          body:
            "Same sort as before - lengths are visited in bucket order, not text order.\n\nTime: O(m · d · L) for d distinct lengths (each slice of length L is built and hashed), plus the sort. Space: the words themselves plus the output.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "[[3, 7], [9, 13], [10, 17]]", sub: "O(m · d · L) · no per-word rescanning" },
          ],
        },
      ],
    },
    {
      id: "trie-walk",
      name: "Trie walk",
      tagline: "Insert every word into one trie, then walk it from each start - one path checks all words at once.",
      time: "O(m · L + k)",
      space: "O(total characters of words)",
      pseudocode: [
        "trie = {}",
        "for word in words:",
        "    node = trie",
        "    for ch in word: node = node.setdefault(ch, {})",
        "    node['#'] = True        # word ends here",
        "pairs = []",
        "for i in range(len(text)):",
        "    node = trie",
        "    for j in range(i, len(text)):",
        "        if text[j] not in node: break",
        "        node = node[text[j]]",
        "        if '#' in node: pairs.append([i, j])",
        "return pairs",
      ],
      code: `def index_pairs(text, words):
    trie = {}
    for word in words:
        node = trie
        for ch in word:
            node = node.setdefault(ch, {})
        node["#"] = True
    pairs = []
    for i in range(len(text)):
        node = trie
        for j in range(i, len(text)):
            if text[j] not in node:
                break
            node = node[text[j]]
            if "#" in node:
                pairs.append([i, j])
    return pairs`,
      steps: [
        {
          title: "Build one trie for all words",
          body:
            "A trie stores words character by character. Each node is a dict of children, and `#` marks the end of a word. Inserting `story`, `fleet` and `leetcode` gives a root with three branches.\n\nNow a single walk starting at any index follows the text through **all** words at once.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [{ key: "root", value: "{s, f, l}" }],
            },
            {
              kind: "vars",
              items: [
                { name: "words", value: "story · fleet · leetcode" },
                { name: "end marker", value: "'#'" },
              ],
            },
          ],
        },
        {
          title: "i = 0: t is not a child",
          body:
            "Start a walk at index 0. The first character is `t`, but the root's children are `s`, `f`, `l` - a miss. No word starts at 0, so break immediately and move `i` on.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [{ key: "root", value: "{s, f, l}" }],
            },
            { kind: "vars", items: [{ name: "lookup 't'", value: "miss → break" }] },
          ],
        },
        {
          title: "i = 3: walk to node stor",
          body:
            "From 3 the walk keeps matching: `s` → `t` → `o` → `r`, four nodes deep. No `#` has appeared, so `stor` is only a prefix - keep going.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 6, tone: "mint" }],
              window: { from: 3, to: 6 },
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{s, f, l}" },
                { key: "s", value: "{t}" },
                { key: "st", value: "{o}" },
                { key: "sto", value: "{r}" },
                { key: "stor", value: "{y}", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "stor" }, { name: "'#' in node", value: "no → keep walking" }] },
          ],
        },
        {
          title: "j = 7: word ends → record",
          body:
            "Reading `y` moves the walk to node `story`. Its children contain `#`, so a word ends exactly here: append `[3, 7]`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "found" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 7, tone: "mint" }],
              window: { from: 3, to: 7 },
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{s, f, l}" },
                { key: "s", value: "{t}" },
                { key: "st", value: "{o}" },
                { key: "sto", value: "{r}" },
                { key: "stor", value: "{y}" },
                { key: "story", value: "{ # }", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "[[3, 7]]" }] },
          ],
        },
        {
          title: "j = 8: break at o",
          body:
            "The next character is `o`, but node `story` has no such child (only `#`). The walk dies - no longer match can start at 3 - so break and try the next start index.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "found", 8: "compare" },
              pointers: [{ name: "j", index: 8, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [{ key: "story", value: "{ # }" }],
            },
            { kind: "vars", items: [{ name: "lookup 'o'", value: "miss → break" }] },
          ],
        },
        {
          title: "i = 9: fleet matches",
          body:
            "Walking from 9 follows `f` → `l` → `e` → `e` → `t`. At `j = 13` the node is `fleet` and it carries `#`, so record `[9, 13]`.\n\nThe next character `c` has no edge from `fleet`, which ends this walk.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 3: "visited", 7: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "visited", 13: "found" },
              pointers: [{ name: "i", index: 9 }, { name: "j", index: 13, tone: "mint" }],
              window: { from: 9, to: 13 },
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "f", value: "{l}" },
                { key: "fl", value: "{e}" },
                { key: "fle", value: "{e}" },
                { key: "flee", value: "{t}" },
                { key: "fleet", value: "{ # }", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "text[9:14]", value: "'fleet'" }, { name: "pairs", value: "[[3, 7], [9, 13]]" }] },
          ],
        },
        {
          title: "i = 10: leetcode matches",
          body:
            "From 10: `l` → `e` → `e` → `t` → `c` → `o` → `d` → `e`. At `j = 17` node `leetcode` has `#`, so record `[10, 17]`. Then `a` breaks the walk.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["t", "h", "e", "s", "t", "o", "r", "y", "o", "f", "l", "e", "e", "t", "c", "o", "d", "e", "a", "n", "d", "m", "e"],
              states: { 9: "visited", 13: "visited", 10: "visited", 11: "visited", 12: "visited", 14: "visited", 15: "visited", 16: "visited", 17: "found" },
              pointers: [{ name: "i", index: 10 }, { name: "j", index: 17, tone: "mint" }],
              window: { from: 10, to: 17 },
            },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "l", value: "{e}" },
                { key: "le", value: "{e}" },
                { key: "lee", value: "{t}" },
                { key: "leet", value: "{c}" },
                { key: "leetc", value: "{o}" },
                { key: "leetco", value: "{d}" },
                { key: "leetcod", value: "{e}" },
                { key: "leetcode", value: "{ # }", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "text[10:18]", value: "'leetcode'" }, { name: "pairs", value: "[[3, 7], [9, 13], [10, 17]]" }] },
          ],
        },
        {
          title: "Return - already sorted",
          body:
            "Both loops only move forward - `i` ascending, then `j` ascending - so the pairs come out in exactly the required order and no sort is needed.\n\nTime O(m · L): each start walks at most L nodes (L = longest word). Space O(total characters of the words) for the trie.",
          pseudoLine: 13,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "The reference goes one step further",
            text: "The reference solution builds an Aho-Corasick automaton: this same trie plus failure links, so a dead end jumps to the longest suffix that is still a prefix instead of restarting at the next i. One pass over the text, O(m + z).",
          },
          visual: [
            { kind: "answer", label: "return", value: "[[3, 7], [9, 13], [10, 17]]", sub: "O(m · L) · no sort needed" },
          ],
        },
      ],
    },
  ],
};
