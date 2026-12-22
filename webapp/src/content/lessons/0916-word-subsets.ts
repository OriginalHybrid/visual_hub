import type { Lesson } from "../../lib/types";

export const wordSubsets: Lesson = {
  question: 916,
  statement:
    "You are given two string arrays `words1` and `words2`. A word `b` is a subset of `a` if every letter of `b` occurs in `a` at least as many times (for example `\"wrr\"` is a subset of `\"warrior\"` but not of `\"world\"`). A word `a` from `words1` is **universal** if every `b` in `words2` is a subset of `a`. Return all universal words in `words1`.",
  example: {
    input: 'words1 = ["amazon","apple","facebook","google","leetcode"], words2 = ["e","o"]',
    output: '["facebook","google","leetcode"]',
    explanation:
      'Every returned word contains both an "e" and an "o". "amazon" has no "e", and "apple" has no "o".',
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "brute-pairs",
      name: "Brute force pairs",
      tagline: "For every word in words1, rebuild every counter of words2 and compare letters one by one.",
      time: "O(M · N)",
      space: "O(L)",
      pseudocode: [
        "result = []",
        "for a in words1:",
        "    ca = Counter(a)",
        "    ok = True",
        "    for b in words2:",
        "        cb = Counter(b)",
        "        for ch in cb:",
        "            if ca[ch] < cb[ch]:",
        "                ok = False; break",
        "        if not ok: break",
        "    if ok: result.append(a)",
        "return result",
      ],
      code: `from collections import Counter
def word_subsets(words1, words2):
    result = []
    for a in words1:
        ca = Counter(a)
        ok = True
        for b in words2:
            cb = Counter(b)
            for ch in cb:
                if ca[ch] < cb[ch]:
                    ok = False
                    break
            if not ok:
                break
        if ok:
            result.append(a)
    return result`,
      steps: [
        {
          title: "Pin a = “amazon”",
          body:
            "The outer loop walks `words1` one word at a time. For each word we test it against **every** `b` in `words2`, starting with `ok = True`.\n\nNothing has been compared yet - the next steps do the counting and the comparing.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            { kind: "array", label: "words2", values: ["e", "o"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "ok", value: "True" }] },
          ],
        },
        {
          title: "Count amazon's letters",
          body:
            "`ca = Counter(\"amazon\")` gives `a: 2, m: 1, z: 1, o: 1, n: 1`. This one dictionary answers every \"how many `ch` does amazon have?\" question in O(1).\n\nNow the inner loop can compare against `b = \"e\"`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "hash",
              label: 'ca = Counter("amazon")',
              entries: [
                { key: "a", value: "2" },
                { key: "m", value: "1" },
                { key: "z", value: "1" },
                { key: "o", value: "1" },
                { key: "n", value: "1" },
              ],
            },
            { kind: "array", label: "words2", values: ["e", "o"], states: { 0: "active" } },
          ],
        },
        {
          title: "amazon vs “e”: 0 < 1 → reject",
          body:
            "`cb = Counter(\"e\")` is just `e: 1`. The check is `ca[\"e\"] < cb[\"e\"]`, i.e. `0 < 1`, which is **True** - amazon is missing an `e`.\n\nSo `ok` becomes False and both loops break: amazon can never be universal.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out" },
              pointers: [{ name: "a", index: 0 }],
            },
            { kind: "hash", label: 'cb = Counter("e")', entries: [{ key: "e", value: "1", state: "active" }] },
            {
              kind: "calc",
              label: "ca[ch] < cb[ch]",
              left: "0",
              op: "<",
              right: "1",
              result: "True",
              verdict: "too-small",
              verdictText: "amazon has no 'e' → not universal",
            },
          ],
        },
        {
          title: "apple vs “e”: 1 < 1 is False → continue",
          body:
            "`a = \"apple\"`: `ca = Counter(\"apple\")` is `a: 1, p: 2, l: 1, e: 1`. Against `b = \"e\"` the check is `1 < 1`, which is **False**.\n\nThe break does not fire, so the same word is now checked against `b = \"o\"`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "hash",
              label: 'ca = Counter("apple")',
              entries: [
                { key: "a", value: "1" },
                { key: "p", value: "2" },
                { key: "l", value: "1" },
                { key: "e", value: "1", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "ca[ch] < cb[ch]",
              left: "1",
              op: "<",
              right: "1",
              result: "False",
              verdict: "match",
              verdictText: "'e' is covered",
            },
          ],
        },
        {
          title: "apple vs “o”: 0 < 1 → reject",
          body:
            "Now `b = \"o\"`: `ca[\"o\"] = 0` while `cb[\"o\"] = 1`, so `0 < 1` is True. Apple fails and is dropped.\n\nNotice the repeated work: `Counter(b)` was rebuilt for every pair we tried.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "a", index: 1 }],
            },
            { kind: "hash", label: 'cb = Counter("o")', entries: [{ key: "o", value: "1", state: "active" }] },
            {
              kind: "calc",
              label: "ca[ch] < cb[ch]",
              left: "0",
              op: "<",
              right: "1",
              result: "True",
              verdict: "too-small",
              verdictText: "apple has no 'o' → not universal",
            },
          ],
        },
        {
          title: "facebook covers both letters",
          body:
            "`Counter(\"facebook\")` has `e: 1` and `o: 2`. The checks `1 < 1` and `2 < 1` are both False, so `ok` stays True and facebook is appended to the result.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "a", index: 2 }],
            },
            {
              kind: "hash",
              label: 'ca = Counter("facebook")',
              entries: [
                { key: "f", value: "1" },
                { key: "a", value: "2" },
                { key: "c", value: "1" },
                { key: "e", value: "1", state: "found" },
                { key: "b", value: "1" },
                { key: "o", value: "2", state: "found" },
                { key: "k", value: "1" },
              ],
            },
            { kind: "calc", label: '"e"', left: "1", op: "<", right: "1", result: "False", verdict: "match", verdictText: "e is covered" },
            { kind: "calc", label: '"o"', left: "2", op: "<", right: "1", result: "False", verdict: "match", verdictText: "o is covered" },
          ],
        },
        {
          title: "google and leetcode pass too",
          body:
            "`google` has `e: 1, o: 2` and `leetcode` has `e: 3, o: 1` - every count is at least the required 1, so both are appended.\n\nThe result now holds three words.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "google", value: "e 1 · o 2 ✓", state: "found" }, { name: "leetcode", value: "e 3 · o 1 ✓", state: "found" }] },
          ],
        },
        {
          title: "Return the result",
          body:
            "Every word was tested against every `b`, with a fresh `Counter` each time. The answer is correct - but full of duplicated counting.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: '["facebook","google","leetcode"]', sub: "3 of the 5 words are universal" },
          ],
        },
      ],
    },
    {
      id: "cached-counters",
      name: "Cached b-counters",
      tagline: "The b words never change - count each of them once, outside the a loop.",
      time: "O(M · N)",
      space: "O(N)",
      pseudocode: [
        "need = [Counter(b) for b in words2]",
        "result = []",
        "for a in words1:",
        "    ca = Counter(a)",
        "    ok = True",
        "    for req in need:",
        "        for ch, n in req.items():",
        "            if ca[ch] < n: ok = False; break",
        "        if not ok: break",
        "    if ok: result.append(a)",
        "return result",
      ],
      code: `from collections import Counter
def word_subsets(words1, words2):
    need = [Counter(b) for b in words2]
    result = []
    for a in words1:
        ca = Counter(a)
        ok = True
        for req in need:
            for ch, n in req.items():
                if ca[ch] < n:
                    ok = False
                    break
            if not ok:
                break
        if ok:
            result.append(a)
    return result`,
      steps: [
        {
          title: "Count each b exactly once",
          body:
            "The previous approach rebuilt `Counter(b)` for every `(a, b)` pair - but the `b` words never change. Build their counters up front: `need = [Counter(\"e\"), Counter(\"o\")]`.\n\nThe inner loop now just reads `req.items()`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "words2", values: ["e", "o"], states: { 0: "visited", 1: "visited" } },
            { kind: "hash", label: 'need[0] = Counter("e")', entries: [{ key: "e", value: "1", state: "new" }] },
            { kind: "hash", label: 'need[1] = Counter("o")', entries: [{ key: "o", value: "1", state: "new" }] },
          ],
        },
        {
          title: "amazon: count its letters",
          body:
            "`ca = Counter(\"amazon\")` = `a: 2, m: 1, z: 1, o: 1, n: 1`. This part is unchanged - one counter per word of words1.\n\nCompare it next with the first cached requirement, `req = {e: 1}`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "hash",
              label: 'ca = Counter("amazon")',
              entries: [
                { key: "a", value: "2" },
                { key: "m", value: "1" },
                { key: "z", value: "1" },
                { key: "o", value: "1" },
                { key: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "amazon vs {e: 1}: 0 < 1 → reject",
          body:
            "`req` comes pre-built, so the check is immediate: `ca[\"e\"] < 1` is `0 < 1` = True.\n\n`ok = False` and the word is dropped without ever touching `b = \"o\"`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out" },
              pointers: [{ name: "a", index: 0 }],
            },
            { kind: "hash", label: "req", entries: [{ key: "e", value: "1", state: "active" }] },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True", verdict: "too-small", verdictText: "missing 'e' → reject" },
          ],
        },
        {
          title: "apple vs {e: 1}: 1 < 1 is False",
          body:
            "`Counter(\"apple\")` has `e: 1`, so `1 < 1` is False. No break - move on to `req = {o: 1}`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "hash",
              label: 'ca = Counter("apple")',
              entries: [
                { key: "a", value: "1" },
                { key: "p", value: "2" },
                { key: "l", value: "1" },
                { key: "e", value: "1", state: "found" },
              ],
            },
            { kind: "calc", left: "1", op: "<", right: "1", result: "False", verdict: "match", verdictText: "'e' is covered" },
          ],
        },
        {
          title: "apple vs {o: 1}: 0 < 1 → reject",
          body:
            "Apple has no `o`: `0 < 1` is True, so `ok = False` again.\n\nThe caching saved counting time, but we are still checking each word against each `b` separately.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "a", index: 1 }],
            },
            { kind: "hash", label: "req", entries: [{ key: "o", value: "1", state: "active" }] },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True", verdict: "too-small", verdictText: "missing 'o' → reject" },
          ],
        },
        {
          title: "facebook passes both reqs",
          body:
            "`e: 1` and `o: 2` beat both requirements: `1 < 1` and `2 < 1` are False, so facebook is appended.\n\nThe same happens for google and leetcode.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "a", index: 2 }],
            },
            { kind: "hash", label: 'Counter("facebook")', entries: [{ key: "e", value: "1", state: "found" }, { key: "o", value: "2", state: "found" }] },
            { kind: "calc", left: "1", op: "<", right: "1", result: "False", verdict: "match", verdictText: "e ok" },
            { kind: "calc", left: "2", op: "<", right: "1", result: "False", verdict: "match", verdictText: "o ok" },
          ],
        },
        {
          title: "Return the result",
          body:
            "Same answer, less duplicated counting - but the word-by-`b` loop is still there. The next approach collapses all `b` requirements into one counter.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: '["facebook","google","leetcode"]', sub: "the b counters were built only twice" },
          ],
        },
      ],
    },
    {
      id: "max-requirement",
      name: "Combined max requirement",
      tagline: "Merge all of words2 into one counter that keeps the maximum count per letter - then each word needs a single check.",
      time: "O(M + N)",
      space: "O(1)",
      pseudocode: [
        "need = Counter()",
        "for b in words2:",
        "    cb = Counter(b)",
        "    for ch in cb:",
        "        need[ch] = max(need[ch], cb[ch])",
        "result = []",
        "for a in words1:",
        "    ca = Counter(a)",
        "    if all(ca[ch] >= n for ch, n in need.items()):",
        "        result.append(a)",
        "return result",
      ],
      code: `from collections import Counter
def word_subsets(words1, words2):
    need = Counter()
    for b in words2:
        cb = Counter(b)
        for ch in cb:
            need[ch] = max(need[ch], cb[ch])
    result = []
    for a in words1:
        ca = Counter(a)
        if all(ca[ch] >= n for ch, n in need.items()):
            result.append(a)
    return result`,
      steps: [
        {
          title: "b = “e”: need[e] = max(0, 1)",
          body:
            "Instead of keeping one counter per `b`, keep **one combined counter**. For `b = \"e\"` we get `cb = {e: 1}`, and `need[\"e\"] = max(0, 1) = 1`.\n\n`max` is what makes this correct: a word must satisfy the *strictest* count any `b` asks for.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "words2", values: ["e", "o"], states: { 0: "active" } },
            { kind: "hash", label: "need", entries: [{ key: "e", value: "1", state: "new" }] },
            { kind: "calc", label: "cb[ch] > need[ch] ?", left: "1", op: ">", right: "0", result: "True", verdict: "match", verdictText: "raise need['e'] to 1" },
          ],
        },
        {
          title: "b = “o”: need[o] = max(0, 1)",
          body:
            "`cb = {o: 1}`, so `need[\"o\"] = max(0, 1) = 1`. The combined requirement is now `{e: 1, o: 1}` - it describes **every** word of words2 at once.\n\nFrom here on, words1 only needs one comparison per word.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "words2", values: ["e", "o"], states: { 0: "visited", 1: "active" } },
            { kind: "hash", label: "need", entries: [{ key: "e", value: "1" }, { key: "o", value: "1", state: "new" }] },
            { kind: "calc", label: "cb[ch] > need[ch] ?", left: "1", op: ">", right: "0", result: "True", verdict: "match", verdictText: "raise need['o'] to 1" },
          ],
        },
        {
          title: "a = “amazon”: count letters",
          body:
            "Now scan `words1`. For `amazon`, `ca = Counter(\"amazon\")` = `a: 2, m: 1, z: 1, o: 1, n: 1`.\n\n`ca` has no `e` entry at all - a missing letter simply counts as 0.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "hash",
              label: 'ca = Counter("amazon")',
              entries: [
                { key: "a", value: "2" },
                { key: "m", value: "1" },
                { key: "z", value: "1" },
                { key: "o", value: "1" },
                { key: "n", value: "1" },
              ],
            },
            { kind: "hash", label: "need", entries: [{ key: "e", value: "1", state: "active" }, { key: "o", value: "1" }] },
          ],
        },
        {
          title: "amazon: 0 ≥ 1 is False → reject",
          body:
            "For `ch = \"e\"`: `ca[\"e\"] = 0` and `need[\"e\"] = 1`, so `0 >= 1` is False and `all(...)` short-circuits immediately.\n\nAmazon is not appended - one failed letter is enough.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out" },
              pointers: [{ name: "a", index: 0 }],
            },
            { kind: "hash", label: "need", entries: [{ key: "e", value: "1", state: "active" }, { key: "o", value: "1" }] },
            { kind: "calc", label: "ca['e'] ≥ need['e']", left: "0", op: "≥", right: "1", result: "False", verdict: "too-small", verdictText: "missing 'e' → not universal" },
          ],
        },
        {
          title: "a = “apple”: count letters",
          body:
            "`Counter(\"apple\")` = `a: 1, p: 2, l: 1, e: 1`. The `e` requirement is satisfied, but apple has no `o`.\n\nCompute the counts first, then check each required letter.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "hash",
              label: 'ca = Counter("apple")',
              entries: [
                { key: "a", value: "1" },
                { key: "p", value: "2" },
                { key: "l", value: "1" },
                { key: "e", value: "1" },
              ],
            },
          ],
        },
        {
          title: "apple: e ok, o missing → reject",
          body:
            "`1 >= 1` is True for `e`, so `all` moves on. For `o`: `0 >= 1` is False.\n\nOne failure rejects the whole word, so apple is dropped.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "a", index: 1 }],
            },
            { kind: "hash", label: "need", entries: [{ key: "e", value: "1", state: "found" }, { key: "o", value: "1", state: "active" }] },
            { kind: "calc", label: "ca['e'] ≥ need['e']", left: "1", op: "≥", right: "1", result: "True", verdict: "match", verdictText: "e is covered" },
            { kind: "calc", label: "ca['o'] ≥ need['o']", left: "0", op: "≥", right: "1", result: "False", verdict: "too-small", verdictText: "no 'o' → reject" },
          ],
        },
        {
          title: "a = “facebook”: count letters",
          body:
            "`Counter(\"facebook\")` = `f: 1, a: 2, c: 1, e: 1, b: 1, o: 2, k: 1`. Both required letters are present, so both checks should pass.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "a", index: 2 }],
            },
            {
              kind: "hash",
              label: 'ca = Counter("facebook")',
              entries: [
                { key: "f", value: "1" },
                { key: "a", value: "2" },
                { key: "c", value: "1" },
                { key: "e", value: "1" },
                { key: "b", value: "1" },
                { key: "o", value: "2" },
                { key: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "facebook: 1 ≥ 1 and 2 ≥ 1 → universal",
          body:
            "Both comparisons are True, so `all(...)` is True and facebook is appended.\n\nNotice this is the same work the previous approach did for **each** `b` - now done once per word.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "a", index: 2 }],
            },
            { kind: "hash", label: "need", entries: [{ key: "e", value: "1", state: "found" }, { key: "o", value: "1", state: "found" }] },
            { kind: "calc", label: "ca['e'] ≥ need['e']", left: "1", op: "≥", right: "1", result: "True", verdict: "match", verdictText: "e is covered" },
            { kind: "calc", label: "ca['o'] ≥ need['o']", left: "2", op: "≥", right: "1", result: "True", verdict: "match", verdictText: "o is covered" },
          ],
        },
        {
          title: "google and leetcode pass too",
          body:
            "`google` = `g: 2, o: 2, l: 1, e: 1` and `leetcode` = `l: 1, e: 3, t: 1, c: 1, o: 1, d: 1`. Both satisfy `e ≥ 1` and `o ≥ 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "words1",
              values: ["amazon", "apple", "facebook", "google", "leetcode"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "hash", label: 'Counter("google")', entries: [{ key: "g", value: "2" }, { key: "o", value: "2", state: "found" }, { key: "l", value: "1" }, { key: "e", value: "1", state: "found" }] },
            { kind: "hash", label: 'Counter("leetcode")', entries: [{ key: "l", value: "1" }, { key: "e", value: "3", state: "found" }, { key: "t", value: "1" }, { key: "c", value: "1" }, { key: "o", value: "1", state: "found" }, { key: "d", value: "1" }] },
          ],
        },
        {
          title: "Return the result",
          body:
            "words2 is scanned once to build `need`, then each word of words1 is counted once and checked against a 26-letter counter - O(M + N) time and O(1) extra space.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: '["facebook","google","leetcode"]', sub: "O(M + N) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
