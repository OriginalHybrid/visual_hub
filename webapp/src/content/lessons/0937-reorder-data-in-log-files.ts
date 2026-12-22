import type { Lesson } from "../../lib/types";

export const reorderDataInLogFiles: Lesson = {
  question: 937,
  statement:
    "You are given an array of logs. Each log is a space-delimited string whose first word is the identifier. Letter-logs have only lowercase letters after the identifier; digit-logs have only digits. Reorder them so that letter-logs come first, sorted lexicographically by content (ties broken by identifier), while digit-logs keep their relative order.",
  example: {
    input:
      'logs = ["dig1 8 1 5 1","let1 art can","dig2 3 6","let2 own kit dig","let3 art zero"]',
    output:
      '["let1 art can","let3 art zero","let2 own kit dig","dig1 8 1 5 1","dig2 3 6"]',
    explanation:
      "The letter-logs sort by content: art can < art zero < own kit dig. The digit-logs stay in their original order at the end.",
  },
  tags: ["Array", "String", "Sorting"],
  approaches: [
    {
      id: "classify-insertion",
      name: "Classify + insertion sort",
      tagline: "Split into letter and digit logs, then insert each letter log into its sorted place by (content, identifier).",
      time: "O(n² · L)",
      space: "O(n · L)",
      pseudocode: [
        "letters, digits = [], []",
        "for log in logs:",
        "    if content starts with a digit: digits.append(log)",
        "    else: letters.append(log)",
        "for i in 1..len(letters)-1:            # insertion sort",
        "    cur = letters[i]; key = (content, id)",
        "    j = i - 1",
        "    while j >= 0 and (content_j, id_j) > key:",
        "        letters[j+1] = letters[j]; j -= 1",
        "    letters[j+1] = cur",
        "return letters + digits",
      ],
      code: `def reorder_log_files(logs):
    letters, digits = [], []
    for log in logs:
        if log.split(' ', 1)[1][0].isdigit():
            digits.append(log)
        else:
            letters.append(log)
    for i in range(1, len(letters)):
        cur = letters[i]
        cid, ccontent = cur.split(' ', 1)
        j = i - 1
        while j >= 0:
            jid, jcontent = letters[j].split(' ', 1)
            if (jcontent, jid) > (ccontent, cid):
                letters[j + 1] = letters[j]
                j -= 1
            else:
                break
        letters[j + 1] = cur
    return letters + digits`,
      steps: [
        {
          title: "Split the logs into two camps",
          body:
            "Every log starts with an identifier, then content. Look at the **first character of the content**: a digit means digit-log, a letter means letter-log.\n\nDigit-logs are never sorted - they only have to keep their input order at the end. Letter-logs get sorted by content, with the identifier as a tie-breaker. Here that gives 3 letter-logs and 2 digit-logs.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["dig1", "let1", "dig2", "let2", "let3"],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "active", 4: "active" },
              caption: "content decides the camp: muted = digit-log",
            },
            {
              kind: "hash",
              label: "split",
              entries: [
                { key: "letters", value: "let1, let2, let3", state: "found" },
                { key: "digits", value: "dig1, dig2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1: pull let2 out",
          body:
            "The prefix `letters[0..0]` is trivially sorted. Take `letters[1] = let2 own kit dig` out of the array and split it into identifier + content - that pair is its sort key.\n\nNow the key has to find its place among the sorted prefix.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "letters",
              values: ["let1", "let2", "let3"],
              states: { 0: "found", 1: "active", 2: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "content", value: "own kit dig", state: "active" },
                { name: "id", value: "let2" },
              ],
            },
          ],
        },
        {
          title: "let2 vs let1: own kit dig > art can",
          body:
            "Compare the keys lexicographically, content first: `own kit dig` against `art can`. The first characters already differ - `'o'` comes after `'a'` - so let2's key is **greater**.\n\nA greater key is already in the right place: stop moving and keep the prefix sorted.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "letters",
              values: ["let1", "let2", "let3"],
              states: { 0: "compare", 1: "active", 2: "muted" },
              pointers: [
                { name: "j", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "compare", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "letters[j]", value: '(art can, let1)' },
                { name: "cur", value: '(own kit dig, let2)', state: "active" },
                { name: "verdict", value: "j < cur → stop", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Place let2 at index 1",
          body:
            "No shift happened, so `letters[j+1] = letters[1] = cur` writes let2 back where it already was. The sorted prefix is now `let1, let2`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "letters",
              values: ["let1", "let2", "let3"],
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "sorted prefix", value: "let1, let2", state: "found" }] },
          ],
        },
        {
          title: "i = 2: pull let3 out",
          body:
            "Next element: `let3 art zero`, so the key is `(art zero, let3)`. The hole is at index 2 and `j` starts at 1, on let2.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "letters",
              values: ["let1", "let2", "let3"],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "content", value: "art zero", state: "active" },
                { name: "id", value: "let3" },
              ],
            },
          ],
        },
        {
          title: "let3 vs let2: art zero < own kit dig",
          body:
            "Compare contents: `art zero` against `own kit dig`. `'a'` comes before `'o'`, so let3's key is **smaller** - it must move left.\n\nThe comparison is the whole decision: smaller means the neighbour slides right, opening a hole.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "letters",
              values: ["let1", "let2", "let3"],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "j", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "compare", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "letters[j]", value: '(own kit dig, let2)' },
                { name: "cur", value: '(art zero, let3)', state: "active" },
                { name: "verdict", value: "j > cur → shift", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Shift let2 right → hole at 1",
          body:
            "`letters[j+1] = letters[j]` copies let2 from index 1 to index 2, then `j` drops to 0. Index 1 is now an empty hole waiting for let3.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "letters",
              values: ["let1", "…", "let2"],
              states: { 0: "found", 1: "muted", 2: "active" },
              pointers: [{ name: "hole", index: 1 }],
              caption: "let2 was copied to index 2",
            },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "cur", value: "let3 art zero" }] },
          ],
        },
        {
          title: "let3 vs let1: art zero > art can",
          body:
            "Compare with the new neighbour, `let1 art can`. Both contents start with `art `, then `'z'` against `'c'` - `'z'` is later, so the key is **greater**. Stop here.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "letters",
              values: ["let1", "…", "let2"],
              states: { 0: "compare", 1: "muted", 2: "active" },
              pointers: [{ name: "j", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "art can < art zero", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "letters[j]", value: '(art can, let1)' },
                { name: "cur", value: '(art zero, let3)', state: "active" },
                { name: "verdict", value: "j < cur → stop", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Place let3 in the hole at 1",
          body:
            "`letters[j+1] = cur` fills the hole: the letter list becomes `let1, let3, let2`. Every letter-log is now in `(content, identifier)` order.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "letters (sorted)",
              values: ["let1", "let3", "let2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "sorted prefix", value: "let1, let3, let2", state: "found" }] },
          ],
        },
        {
          title: "Return letters + digits",
          body:
            "The digit-logs were never touched, so appending them keeps `dig1` before `dig2` exactly as in the input.\n\nInsertion sort moved at most a few elements per insertion - simple, but quadratic in the number of letter-logs.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["let1", "let3", "let2", "dig1", "dig2"],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited" },
              caption: "letters sorted by content · digits in input order",
            },
            { kind: "answer", label: "return", value: "[let1, let3, let2, dig1, dig2]", sub: "O(n² · L) time · O(n · L) space" },
          ],
        },
      ],
    },
    {
      id: "decorate-sort-undecorate",
      name: "Decorate, sort, undecorate",
      tagline: "Attach an explicit sort key to every log, sort the pairs, then keep only the logs.",
      time: "O(n log n · L)",
      space: "O(n · L)",
      pseudocode: [
        "keyed = []",
        "for index, log in enumerate(logs):",
        "    ident, rest = log.split(' ', 1)",
        "    if rest starts with a letter: key = (0, rest, ident)",
        "    else: key = (1, index)          # index keeps digit order",
        "    keyed.append((key, log))",
        "keyed.sort()                       # compares keys left to right",
        "return [log for key, log in keyed]",
      ],
      code: `def reorder_log_files(logs):
    keyed = []
    for index, log in enumerate(logs):
        ident, rest = log.split(' ', 1)
        if rest[0].isalpha():
            key = (0, rest, ident)
        else:
            key = (1, index)
        keyed.append((key, log))
    keyed.sort()
    return [log for key, log in keyed]`,
      steps: [
        {
          title: "Give every log an explicit key",
          body:
            "Instead of comparing logs over and over, build a **decorated** list: each log is paired with a tuple that fully decides its rank.\n\nThen a single generic sort does all the ordering, and the keys are thrown away at the end. Letter-logs get `(0, content, identifier)`; digit-logs get `(1, index)` so they can never outrank a letter-log and keep their order among themselves.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["dig1", "let1", "dig2", "let2", "let3"],
              caption: "each log will be paired with a key",
            },
            { kind: "hash", label: "keyed", entries: [], emptyHint: "nothing decorated yet" },
          ],
        },
        {
          title: "Key of let1: (0, art can, let1)",
          body:
            "Split on the **first** space: `ident = let1`, `rest = art can`. The rest starts with a letter, so the key is `(0, rest, ident)`.\n\nThe leading 0 is the group: every letter-log sorts before every digit-log.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["dig1", "let1", "dig2", "let2", "let3"],
              states: { 1: "active" },
              pointers: [{ name: "log", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ident", value: "let1" },
                { name: "rest", value: "art can" },
                { name: "key", value: "(0, art can, let1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Key of dig1: (1, 0)",
          body:
            "Here the rest starts with a digit, so the key is just `(1, index)` - index 0 for dig1. Nothing inside the log is ever compared: all digit-logs share group 1, and the index only preserves their input order.\n\nThat is exactly the stability requirement, written out explicitly.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["dig1", "let1", "dig2", "let2", "let3"],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "log", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ident", value: "dig1" },
                { name: "rest", value: "8 1 5 1" },
                { name: "key", value: "(1, 0)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "All five logs decorated",
          body:
            "Every log now carries its key: `let1 → (0, art can, let1)`, `dig1 → (1, 0)`, `dig2 → (1, 2)`, `let2 → (0, own kit dig, let2)`, `let3 → (0, art zero, let3)`.\n\nFrom now on the logs themselves are irrelevant to the comparison.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "keyed (log → key)",
              entries: [
                { key: "dig1", value: "(1, 0)" },
                { key: "let1", value: "(0, art can, let1)" },
                { key: "dig2", value: "(1, 2)" },
                { key: "let2", value: "(0, own kit dig, let2)" },
                { key: "let3", value: "(0, art zero, let3)" },
              ],
            },
          ],
        },
        {
          title: "art can vs art zero: 'c' < 'z'",
          body:
            "Tuples compare element by element. Both start with 0, so the second element decides: `art can` against `art zero`.\n\nThey agree on `art ` and differ at the next character - `'c'` before `'z'` - so `(0, art can, let1)` sorts first. The identifier would only matter if the contents were equal.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "the two keys",
              entries: [
                { key: "let1", value: "(0, art can, let1)", state: "active" },
                { key: "let3", value: "(0, art zero, let3)" },
              ],
            },
            {
              kind: "array",
              label: "content, character by character",
              chars: true,
              values: ["a", "r", "t", "␣", "c", "z"],
              states: { 4: "compare", 5: "compare" },
              indexLabels: ["0", "1", "2", "3", "4", "4"],
              caption: "same up to index 3 (␣ = space) · 'c' < 'z' at index 4",
            },
          ],
        },
        {
          title: "(1, 0) vs (1, 2): dig1 first",
          body:
            "The digit keys share group 1 and differ only in the index: `(1, 0) < (1, 2)`. Sorting them yields `dig1` then `dig2` - the same order as the input.\n\nWith `(1,)` alone they would compare equal and stability would do the same job; the explicit index just makes it visible.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "digit keys",
              entries: [
                { key: "dig1", value: "(1, 0)", state: "found" },
                { key: "dig2", value: "(1, 2)" },
              ],
            },
            { kind: "vars", items: [{ name: "verdict", value: "(1, 0) < (1, 2)", state: "found" }] },
          ],
        },
        {
          title: "Undecorate → final order",
          body:
            "Sorted keys: `(0, art can, let1)`, `(0, art zero, let3)`, `(0, own kit dig, let2)`, `(1, 0)`, `(1, 2)`. Strip the keys and the logs come out in exactly the required order.\n\nEach key is built once and the sort does O(n log n) key comparisons - one sort, no nested rescans.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["let1", "let3", "let2", "dig1", "dig2"],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited" },
            },
            { kind: "answer", label: "return", value: "[let1, let3, let2, dig1, dig2]", sub: "O(n log n · L) time · O(n · L) space" },
          ],
        },
      ],
    },
    {
      id: "custom-key",
      name: "Custom sort key",
      tagline: "One sorted() call whose key function returns (0, content, id) for letters and a single shared (1,) for digits.",
      time: "O(n log n · L)",
      space: "O(n · L)",
      pseudocode: [
        "key(log):",
        "    ident, rest = log.split(' ', 1)",
        "    if rest starts with a letter:",
        "        return (0, rest, ident)     # letters first, by content, then id",
        "    return (1,)                    # every digit log ties",
        "return sorted(logs, key=key)       # stable sort keeps digit order",
      ],
      code: `def reorder_log_files(logs):
    def key(log):
        ident, rest = log.split(' ', 1)
        if rest[0].isalpha():
            return (0, rest, ident)
        return (1,)
    return sorted(logs, key=key)`,
      steps: [
        {
          title: "Let sorted() do the comparisons",
          body:
            "`sorted(logs, key=key)` calls `key` once per log and then compares only the returned tuples. Two things make this the clean solution:\n\n1. A tuple comparison is lexicographic - first element, then second, then third.\n2. Python's sort is **stable**: equal keys keep their input order, so digit-logs need no index at all.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["dig1", "let1", "dig2", "let2", "let3"],
              caption: "the key function decides everything from here",
            },
          ],
        },
        {
          title: "Key of let1: (0, art can, let1)",
          body:
            "Split `let1 art can` on the first space: `ident = let1`, `rest = art can`. `rest[0]` is `'a'`, a letter, so return `(0, rest, ident)`.\n\nThe 0 puts all letter-logs ahead of all digit-logs.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["dig1", "let1", "dig2", "let2", "let3"],
              states: { 1: "active" },
              pointers: [{ name: "log", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ident", value: "let1" },
                { name: "rest", value: "art can" },
                { name: "key", value: "(0, art can, let1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Key of dig1: (1,)",
          body:
            "For `dig1 8 1 5 1` the rest starts with `'8'`, so the function returns the tuple `(1,)` - one element, no content, no identifier.\n\nEvery digit-log returns exactly the same key, which is why their order must come from stability.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["dig1", "let1", "dig2", "let2", "let3"],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "log", index: 0 }],
            },
            { kind: "vars", items: [{ name: "rest", value: "8 1 5 1" }, { name: "key", value: "(1,)", state: "new" }] },
          ],
        },
        {
          title: "Compare (0, art can, let1) vs (0, art zero, let3)",
          body:
            "First elements: `0 == 0`, tie. Second: `art can` against `art zero` - same `art ` prefix, then `'c'` < `'z'`, so let1 wins. The third element is never even reached.\n\nThis is exactly the comparison the previous approach built by hand - now it is tuple semantics doing it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "keys being compared",
              entries: [
                { key: "let1", value: "(0, art can, let1)", state: "active" },
                { key: "let3", value: "(0, art zero, let3)" },
              ],
            },
            {
              kind: "array",
              label: "second element, character by character",
              chars: true,
              values: ["a", "r", "t", "␣", "c", "z"],
              states: { 4: "compare", 5: "compare" },
              indexLabels: ["0", "1", "2", "3", "4", "4"],
              caption: "indexes 0-3 equal (␣ = space) · 'c' < 'z' decides",
            },
          ],
        },
        {
          title: "Digit keys tie → stable sort wins",
          body:
            "`dig1` and `dig2` both produce `(1,)`. A comparison of equal keys changes nothing, so the sort leaves them in the order they appeared: `dig1` before `dig2`.\n\nNo index bookkeeping needed - stability is guaranteed by Python's Timsort.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "digit keys",
              entries: [
                { key: "dig1", value: "(1,)", state: "found" },
                { key: "dig2", value: "(1,)", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "stable order", value: "dig1, dig2", state: "found" }] },
          ],
        },
        {
          title: "Final order",
          body:
            "Three letter-logs sorted by content, then the digit-logs untouched. The key function is O(L) per log and the sort O(n log n) comparisons - the same bound as before, with far less code.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["let1", "let3", "let2", "dig1", "dig2"],
              states: { 0: "found", 1: "found", 2: "found", 3: "visited", 4: "visited" },
            },
            { kind: "answer", label: "return", value: "[let1, let3, let2, dig1, dig2]", sub: "O(n log n · L) time · O(n · L) space" },
          ],
        },
      ],
    },
  ],
};
