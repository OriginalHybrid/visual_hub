import type { Lesson } from "../../lib/types";

export const findAndReplacePattern: Lesson = {
  question: 890,
  statement:
    "Given a list of words and a string `pattern`, return every word that matches `pattern`. A word matches when the letters of `pattern` and the letters of the word correspond one-to-one: equal positions in the pattern must hold equal letters in the word, and different positions must hold different letters.",
  example: {
    input: 'words = ["abc","deq","mee","aqq","dkx","ccc"], pattern = "abb"',
    output: '["mee","aqq"]',
    explanation:
      'In "mee" and "aqq" the two `b` positions share one letter (e, q) while the `a` position holds a different one (m, a).',
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "pairwise-check",
      name: "Pairwise position check",
      tagline: "Two letters repeat together or not at all - check every pair of positions.",
      time: "O(n · l²)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for word in words:",
        "    ok = True",
        "    for i in range(len(pattern)):",
        "        for j in range(i + 1, len(pattern)):",
        "            if (pattern[i] == pattern[j]) != (word[i] == word[j]):",
        "                ok = False",
        "    if ok:",
        "        result.append(word)",
        "return result",
      ],
      code: `def find_and_replace(words, pattern):
    result = []
    for word in words:
        ok = True
        for i in range(len(pattern)):
            for j in range(i + 1, len(pattern)):
                if (pattern[i] == pattern[j]) != (word[i] == word[j]):
                    ok = False
        if ok:
            result.append(word)
    return result`,
      steps: [
        {
          title: "The rule: repeats must line up",
          body:
            "A word matches `pattern` when the two strings repeat in exactly the same places. Equivalently: for every pair of positions `(i, j)`, `pattern[i] == pattern[j]` must be true exactly when `word[i] == word[j]` is.\n\nSo the literal solution checks every pair of positions for every word. Start with the first word, \"abc\".",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "b"] },
            { kind: "array", label: "word", chars: true, values: ["a", "b", "c"] },
            {
              kind: "vars",
              items: [
                { name: "ok", value: "True" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Pair (0,1): a≠b and a≠b",
          body:
            "Check the pair `i = 0, j = 1`. In the pattern, `a` and `b` differ (False); in the word, `a` and `b` also differ (False).\n\nBoth comparisons give False, so they agree - no contradiction yet.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "a vs b", tone: "amber" }],
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "a vs b", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "pattern[0]==pattern[1]", value: "False" },
                { name: "word[0]==word[1]", value: "False" },
                { name: "agree?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pair (1,2): b=b but b≠c",
          body:
            "Next pair: `i = 1, j = 2`. The pattern repeats here - `b == b` is True - but the word does not: `b == c` is False.\n\nTrue against False: the repeats disagree.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b"],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "b = b", tone: "amber" }],
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "b vs c", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "pattern[1]==pattern[2]", value: "True" },
                { name: "word[1]==word[2]", value: "False" },
                { name: "agree?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Disagreement → ok = False",
          body:
            "The `if` on line 6 saw the mismatch, so line 7 sets `ok = False`. The remaining pairs are still checked, but the verdict is already sealed.\n\nWhen the loops end, `if ok` skips the append: \"abc\" is rejected.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              states: { 1: "compare", 2: "compare" },
            },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Next word: mee",
          body:
            "Reset `ok = True` and test \"mee\" against \"abb\". Pairs (0,1) and (0,2) differ in the pattern and also differ in the word.\n\nThe decisive pair is (1,2): `b == b` is True and `e == e` is True - repeats agree.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b"],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "b = b", tone: "amber" }],
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["m", "e", "e"],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "e = e", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "pattern[1]==pattern[2]", value: "True" },
                { name: "word[1]==word[2]", value: "True" },
                { name: "agree?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All pairs agree → append mee",
          body:
            "Every pair agreed - repeats matched repeats, non-repeats matched non-repeats - so `ok` is still True and \"mee\" joins the result.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["m", "e", "e"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "ok", value: "True", state: "found" },
                { name: "result", value: '["mee"]', state: "new" },
              ],
            },
          ],
        },
        {
          title: "ccc: pattern differs, word repeats",
          body:
            "For \"ccc\" the pair (0,1) is the killer: `pattern[0] != pattern[1]` (False) but `word[0] == word[1]` (True, both are c).\n\nFalse ≠ True → `ok = False`, and \"ccc\" is rejected. A one-way map would have accepted it - both `a` and `b` map to `c` - which is why the full bijection matters.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why l² checks per word",
            text: "Every pair of positions is compared, so a word of length l costs l·(l−1)/2 comparisons. Fine for l ≤ 20, wasteful for long strings.",
          },
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "a vs b", tone: "amber" }],
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "c", "c"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "c = c", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "pattern[0]==pattern[1]", value: "False" },
                { name: "word[0]==word[1]", value: "True" },
                { name: "agree?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the matching words",
          body:
            "\"deq\" and \"dkx\" fail at (1,2) exactly like \"abc\"; \"aqq\" passes every pair exactly like \"mee\". After all six words the result is `[\"mee\", \"aqq\"]`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abc", "deq", "mee", "aqq", "dkx", "ccc"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "out", 5: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["mee","aqq"]',
              sub: "the words whose repeats line up with abb",
            },
          ],
        },
      ],
    },
    {
      id: "two-maps",
      name: "Two maps (bijection)",
      tagline: "Remember the pairing in both directions and reject the first conflict.",
      time: "O(n · l)",
      space: "O(l)",
      pseudocode: [
        "result = []",
        "for word in words:",
        "    to_word, to_pattern = {}, {}",
        "    ok = True",
        "    for pc, wc in zip(pattern, word):",
        "        if to_word.setdefault(pc, wc) != wc or to_pattern.setdefault(wc, pc) != pc:",
        "            ok = False",
        "    if ok:",
        "        result.append(word)",
        "return result",
      ],
      code: `def find_and_replace(words, pattern):
    result = []
    for word in words:
        to_word, to_pattern = {}, {}
        ok = True
        for pc, wc in zip(pattern, word):
            if to_word.setdefault(pc, wc) != wc or to_pattern.setdefault(wc, pc) != pc:
                ok = False
        if ok:
            result.append(word)
    return result`,
      steps: [
        {
          title: "Two maps, one pass",
          body:
            "The pairwise check re-compares the same positions many times. Instead, walk each word once and remember the pairing in **both** directions: `to_word` (pattern letter → word letter) and `to_pattern` (word letter → pattern letter).\n\nBoth are needed: `to_word` alone lets two pattern letters share one word letter, which is not a bijection.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "pattern", chars: true, values: ["a", "b", "b"] },
            { kind: "array", label: "word", chars: true, values: ["a", "b", "c"] },
            { kind: "hash", label: "to_word", entries: [], emptyHint: "empty" },
            { kind: "hash", label: "to_pattern", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "a / a: both lookups miss",
          body:
            "`pc = 'a'`, `wc = 'a'`. `to_word.setdefault('a', 'a')` finds nothing, stores `a → a` and returns `a` - equal to `wc`, so the forward check passes. The reverse map does the same on the other side of the `or`.\n\n`setdefault` is lookup *and* insert in one call.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "to_word", entries: [{ key: "a", value: "a", state: "new" }] },
            { kind: "hash", label: "to_pattern", entries: [{ key: "a", value: "a", state: "new" }] },
          ],
        },
        {
          title: "b / c: forward map says b → b",
          body:
            "At `i = 2`, `pc = 'b'` but `wc = 'c'`. `to_word` already holds `b → b`, so `setdefault` returns `b`, and `b != c` - the forward check fails.\n\nOne stored value disagrees with the incoming letter.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "to_word",
              entries: [
                { key: "a", value: "a" },
                { key: "b", value: "b", state: "found" },
              ],
            },
            { kind: "hash", label: "to_pattern", entries: [{ key: "a", value: "a" }, { key: "b", value: "b" }] },
            {
              kind: "vars",
              items: [
                { name: "stored", value: "b" },
                { name: "incoming", value: "c" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "ok = False → abc is out",
          body:
            "The failing check flips `ok`. At the end of the word `if ok` is False, so nothing is appended.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "to_word",
              entries: [
                { key: "a", value: "a" },
                { key: "b", value: "b", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ok", value: "False", state: "muted" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "mee: every pair is consistent",
          body:
            "New word, fresh maps. `a → m`, then `b → e`, and at the last `e` the forward map returns `e` for `b` while the reverse returns `b` for `e` - both agree.\n\nNo conflict anywhere, so `ok` stays True.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["m", "e", "e"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "to_word",
              entries: [
                { key: "a", value: "m" },
                { key: "b", value: "e", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "to_pattern",
              entries: [
                { key: "m", value: "a" },
                { key: "e", value: "b", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append mee",
          body: "`ok` is True, so \"mee\" is added: `result = [\"mee\"]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "ok", value: "True", state: "found" },
                { name: "result", value: '["mee"]', state: "new" },
              ],
            },
          ],
        },
        {
          title: "ccc: the reverse map catches it",
          body:
            "First `a → c` and `c → a`. Then `pc = 'b'`, `wc = 'c'`: the forward map has no `b`, so it inserts `b → c` and passes - but `to_pattern` already holds `c → a`, and `a != b`, so the reverse check fails.\n\nThis is the case a single map misses: two different pattern letters claiming the same word letter.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["c", "c", "c"],
              states: { 0: "visited", 1: "active", 2: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "to_word",
              entries: [
                { key: "a", value: "c" },
                { key: "b", value: "c", state: "new" },
              ],
            },
            { kind: "hash", label: "to_pattern", entries: [{ key: "c", value: "a", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "stored", value: "a" },
                { name: "incoming", value: "b" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the matches",
          body:
            "\"deq\" and \"dkx\" hit the same forward conflict as \"abc\"; \"aqq\" passes like \"mee\". The filter keeps `[\"mee\", \"aqq\"]`.\n\nEach word is scanned once with O(1) map operations - O(n · l) overall.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abc", "deq", "mee", "aqq", "dkx", "ccc"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "out", 5: "out" },
            },
            { kind: "answer", label: "return", value: '["mee","aqq"]', sub: "O(n · l) time · O(l) space" },
          ],
        },
      ],
    },
    {
      id: "normalize",
      name: "Normalize to first-occurrence codes",
      tagline: "Compress every string to the same canonical shape, then just compare lists.",
      time: "O(n · l)",
      space: "O(l)",
      pseudocode: [
        "def normalize(s):",
        "    code = {}",
        "    for ch in s:",
        "        if ch not in code:",
        "            code[ch] = len(code)",
        "    return [code[ch] for ch in s]",
        "target = normalize(pattern)",
        "result = []",
        "for word in words:",
        "    if normalize(word) == target:",
        "        result.append(word)",
        "return result",
      ],
      code: `def normalize(s):
    code = {}
    for ch in s:
        if ch not in code:
            code[ch] = len(code)
    return [code[ch] for ch in s]

def find_and_replace(words, pattern):
    target = normalize(pattern)
    result = []
    for word in words:
        if normalize(word) == target:
            result.append(word)
    return result`,
      steps: [
        {
          title: "Number the first occurrences",
          body:
            "Instead of comparing a word to the pattern letter by letter, compress both into a canonical form: replace each character by the order in which it first appears.\n\nFor \"abb\": `a` is new → 0, `b` is new → 1, the second `b` is known → 1. The code is `[0, 1, 1]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "b", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "code",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "array", label: "target", values: [0, 1, 1], caption: "normalized pattern" },
          ],
        },
        {
          title: "Normalize abc",
          body:
            "Each `normalize` call starts a fresh map. In \"abc\" all three letters are new, so they get 0, 1, 2 in order: `[0, 1, 2]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "code",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "1" },
                { key: "c", value: "2", state: "new" },
              ],
            },
            { kind: "array", label: "normalize(abc)", values: [0, 1, 2] },
          ],
        },
        {
          title: "[0,1,2] ≠ [0,1,1] → skip",
          body:
            "Compare position by position with the target: 0 = 0, 1 = 1, but 2 ≠ 1. One difference is enough - \"abc\" is not appended.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "array", label: "normalize(abc)", values: [0, 1, 2], states: { 2: "compare" } },
            { kind: "array", label: "target", values: [0, 1, 1], states: { 2: "compare" } },
            { kind: "vars", items: [{ name: "equal?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Normalize mee → [0,1,1]",
          body: "`m` is new → 0, `e` is new → 1, the second `e` is known → 1. Exactly the target `[0, 1, 1]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["m", "e", "e"] },
            {
              kind: "hash",
              label: "code",
              entries: [
                { key: "m", value: "0" },
                { key: "e", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "normalize(mee)",
              values: [0, 1, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Equal → append mee",
          body: "The lists are identical, so \"mee\" is kept.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [{ kind: "vars", items: [{ name: "result", value: '["mee"]', state: "new" }] }],
        },
        {
          title: "ccc → [0,0,0] → skip",
          body:
            "All three letters are the same, so the code is `[0, 0, 0]` - clearly not `[0, 1, 1]`. Meanwhile \"deq\" and \"dkx\" normalize to `[0, 1, 2]` and \"aqq\" to `[0, 1, 1]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["c", "c", "c"] },
            { kind: "hash", label: "code", entries: [{ key: "c", value: "0" }] },
            {
              kind: "array",
              label: "normalize(ccc)",
              values: [0, 0, 0],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
          ],
        },
        {
          title: "Return the matches",
          body:
            "Only the words whose normalized form equals `[0, 1, 1]` survive: `[\"mee\", \"aqq\"]`.\n\nEach word is normalized in one pass, so this is O(n · l) with a tiny constant - the standard interview answer.",
          pseudoLine: 12,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Why normalizing is a bijection test",
            text: "Two strings match exactly when they have the same equality structure, and the first-occurrence code captures precisely that structure.",
          },
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["abc", "deq", "mee", "aqq", "dkx", "ccc"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "out", 5: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["mee","aqq"]',
              sub: "normalized form == [0, 1, 1]",
            },
          ],
        },
      ],
    },
  ],
};
