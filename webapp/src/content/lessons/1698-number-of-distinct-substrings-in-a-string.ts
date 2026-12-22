import type { Lesson } from "../../lib/types";

const S = "aabbaba".split("");

export const numberOfDistinctSubstrings: Lesson = {
  question: 1698,
  statement:
    "Given a string `s`, return the number of **distinct** substrings of `s`. A substring is any contiguous slice of `s` - drop zero or more characters from the front and zero or more from the back - and each different slice counts once, no matter how often it occurs.",
  example: {
    input: 's = "aabbaba"',
    output: "21",
    explanation:
      "There are 7·8/2 = 28 slices in total and 7 of them repeat an earlier slice, leaving 21 distinct substrings - from `a` and `b` up to `aabbaba`.",
  },
  tags: ["String", "Trie", "Suffix Array", "Rolling Hash"],
  approaches: [
    {
      id: "brute-force-slices",
      name: "Brute force slices",
      tagline: "Enumerate every slice s[i:j], drop it into a set, and count what survives.",
      time: "O(n³)",
      space: "O(n³)",
      pseudocode: [
        "seen = set()",
        "for i in range(n):",
        "    for j in range(i + 1, n + 1):",
        "        seen.add(s[i:j])",
        "return len(seen)",
      ],
      code: `def count_distinct(s):
    n = len(s)
    seen = set()
    for i in range(n):
        for j in range(i + 1, n + 1):
            seen.add(s[i:j])
    return len(seen)`,
      steps: [
        {
          title: "Two loops over every slice",
          body:
            "A substring is fixed by two cut points: a start `i` and an end `j` (exclusive). For `n = 7` that is 7 + 6 + ... + 1 = **28** slices to visit.\n\nThe set starts empty and the first slice to try is `s[0:1]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "slices", value: "28" },
                { name: "|seen|", value: "0" },
              ],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no substrings yet" },
          ],
        },
        {
          title: "First slice: s[0:1] = a",
          body:
            "`j = 1` cuts after one character, so the slice is `s[0:1] = a`. It is not in the set, so it is inserted and `|seen|` becomes 1.\n\nThen `j` advances: same start, one character longer.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "a", value: "i = 0", state: "new" }] },
            { kind: "vars", items: [{ name: "|seen|", value: "1" }] },
          ],
        },
        {
          title: "i = 0: seven new slices",
          body:
            "With `i` pinned at 0, `j` runs 1 → 7: `a`, `aa`, `aab`, `aabb`, `aabba`, `aabbab`, `aabbaba`. No earlier slice started at 0, so all seven are new.\n\nOne full inner loop put seven entries in the set.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 0, to: 6 },
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "a", value: "i = 0" },
                { key: "aa", value: "i = 0" },
                { key: "aab", value: "i = 0" },
                { key: "aabb", value: "i = 0" },
                { key: "aabba", value: "i = 0" },
                { key: "aabbab", value: "i = 0" },
                { key: "aabbaba", value: "i = 0", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "|seen|", value: "7" }] },
          ],
        },
        {
          title: "i = 1: a is already there",
          body:
            "`i` moves to 1 and `j` restarts at 2. The slice is `s[1:2] = a` - but `a` was inserted from start 0. A set keeps one copy, so `|seen|` stays 7.\n\nThis is exactly why the answer is smaller than 28.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "a", value: "i = 0", state: "found" },
                { key: "aa", value: "i = 0" },
                { key: "aab", value: "i = 0" },
                { key: "aabb", value: "i = 0" },
                { key: "aabba", value: "i = 0" },
                { key: "aabbab", value: "i = 0" },
                { key: "aabbaba", value: "i = 0" },
              ],
            },
            { kind: "calc", left: '"a"', op: "in", right: "seen", result: "True", verdictText: "duplicate → size stays 7" },
          ],
        },
        {
          title: "i = 1: five fresh slices",
          body:
            "The rest of `i = 1` is new: `ab`, `abb`, `abba`, `abbab`, `abbaba`. None of them appeared in any slice starting at 0, because those all begin with `a` followed by `a` or nothing.\n\nThe set grows 7 → 12.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 1, to: 6 },
              states: { 0: "muted", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "a", value: "i = 0" },
                { key: "aa", value: "i = 0" },
                { key: "aab", value: "i = 0" },
                { key: "aabb", value: "i = 0" },
                { key: "aabba", value: "i = 0" },
                { key: "aabbab", value: "i = 0" },
                { key: "aabbaba", value: "i = 0" },
                { key: "ab", value: "i = 1" },
                { key: "abb", value: "i = 1" },
                { key: "abba", value: "i = 1" },
                { key: "abbab", value: "i = 1" },
                { key: "abbaba", value: "i = 1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "|seen|", value: "12" }] },
          ],
        },
        {
          title: "i = 2: b, bb, bba, bbab, bbaba",
          body:
            "Start 2 opens with `b`, which no earlier slice began with, so the whole family is new: `b`, `bb`, `bba`, `bbab`, `bbaba`.\n\nFive more entries - the set is at 17.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 2, to: 6 },
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "a", value: "i = 0" },
                { key: "aa", value: "i = 0" },
                { key: "aab", value: "i = 0" },
                { key: "aabb", value: "i = 0" },
                { key: "aabba", value: "i = 0" },
                { key: "aabbab", value: "i = 0" },
                { key: "aabbaba", value: "i = 0" },
                { key: "ab", value: "i = 1" },
                { key: "abb", value: "i = 1" },
                { key: "abba", value: "i = 1" },
                { key: "abbab", value: "i = 1" },
                { key: "abbaba", value: "i = 1" },
                { key: "b", value: "i = 2" },
                { key: "bb", value: "i = 2" },
                { key: "bba", value: "i = 2" },
                { key: "bbab", value: "i = 2" },
                { key: "bbaba", value: "i = 2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "|seen|", value: "17" }] },
          ],
        },
        {
          title: "i = 3: only ba, bab, baba are new",
          body:
            "Start 3 gives `b` (old), then `ba`, `bab`, `baba` - all new. The single `b` was already stored from start 2, so it adds nothing.\n\nThe set is at 20.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 3, to: 6 },
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 4: "active", 5: "active", 6: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "seen - newest group highlighted",
              entries: [
                { key: "i = 0", value: "7: a … aabbaba", state: "muted" },
                { key: "i = 1", value: "5: ab … abbaba", state: "muted" },
                { key: "i = 2", value: "5: b … bbaba", state: "muted" },
                { key: "ba", value: "i = 3", state: "new" },
                { key: "bab", value: "i = 3", state: "new" },
                { key: "baba", value: "i = 3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "|seen|", value: "20" }] },
          ],
        },
        {
          title: "i = 4 finds the last one: aba",
          body:
            "Start 4 gives `a` (old), `ab` (old) and `aba` - new for the first time. Starts 5 and 6 only produce `b`, `ba`, `a`, all already stored.\n\nThat closes the loops with `|seen| = 21`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 4, to: 6 },
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 5: "active", 6: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "seen - grouped by first start",
              entries: [
                { key: "i = 0", value: "7: a … aabbaba" },
                { key: "i = 1", value: "5: ab … abbaba" },
                { key: "i = 2", value: "5: b … bbaba" },
                { key: "i = 3", value: "3: ba, bab, baba" },
                { key: "i = 4", value: "1: aba", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "|seen|", value: "21" }] },
          ],
        },
        {
          title: "Return the size of the set",
          body:
            "After every slice has been offered to the set, `len(seen)` is the number of distinct substrings: **21**.\n\nEach of the O(n²) slices is copied and hashed in O(n), so this literal solution is O(n³) - fine for `n ≤ 500`, but the next approaches remove the repeated copying.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why slices are expensive",
            text: "s[i:j] builds a brand-new string and hashes all of its characters. Both costs grow with the slice length, which is why the triple loop is O(n³), not O(n²).",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: "21", sub: "28 slices · 7 repeats" },
          ],
        },
      ],
    },
    {
      id: "rolling-hash",
      name: "Rolling hash",
      tagline: "Grow each substring one character at a time and update its hash in O(1).",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "seen = set()",
        "for i in range(n):",
        "    h = 0",
        "    for j in range(i, n):",
        "        h = (h * BASE + code(s[j])) % MOD",
        "        seen.add(h)",
        "return len(seen)",
      ],
      code: `def count_distinct(s):
    BASE, MOD = 27, 10**9 + 7
    seen = set()
    for i in range(len(s)):
        h = 0
        for j in range(i, len(s)):
            h = (h * BASE + ord(s[j]) - 96) % MOD
            seen.add(h)
    return len(seen)`,
      steps: [
        {
          title: "A substring is a number in base 27",
          body:
            "Give every letter a digit: `a = 1`, `b = 2`, ... `z = 26`. A string is then a number written in base `BASE = 27`, and appending a character is just `h = h * 27 + digit`.\n\nTaking `h` modulo the big prime `MOD` keeps every hash below 10⁹ + 7, while the hash stays unique in practice. `i = 0`, `h = 0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "BASE", value: "27" },
                { name: "MOD", value: "10⁹ + 7" },
                { name: "h", value: "0" },
                { name: "|seen|", value: "0" },
              ],
            },
            { kind: "hash", label: "seen (hash → substring)", entries: [], emptyHint: "no hashes yet" },
          ],
        },
        {
          title: "j = 0: a → h = 0·27 + 1 = 1",
          body:
            "The first character is `a`, digit 1. The formula extends the empty hash: `0 * 27 + 1 = 1`.\n\nHash 1 is new, so it joins the set as the fingerprint of `a`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", label: "h = h·27 + digit", left: "0", op: "× 27 +", right: "1", result: "1" },
            { kind: "hash", label: "seen (hash → substring)", entries: [{ key: "1", value: '"a"', state: "new" }] },
          ],
        },
        {
          title: "j = 1: aa → h = 1·27 + 1 = 28",
          body:
            "Slide `j` right: reuse the hash of `a` and append another `a`. `1 * 27 + 1 = 28`.\n\nThe expensive part - hashing the whole prefix - never happens again; one multiply and one add per extension.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", label: "h = h·27 + digit", left: "1", op: "× 27 +", right: "1", result: "28" },
            {
              kind: "hash",
              label: "seen (hash → substring)",
              entries: [
                { key: "1", value: '"a"' },
                { key: "28", value: '"aa"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 2: aab → h = 28·27 + 2 = 758",
          body:
            "Append `b` (digit 2): `28 * 27 + 2 = 758`. Again a brand-new hash.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", label: "h = h·27 + digit", left: "28", op: "× 27 +", right: "2", result: "758" },
            {
              kind: "hash",
              label: "seen (hash → substring)",
              entries: [
                { key: "1", value: '"a"' },
                { key: "28", value: '"aa"' },
                { key: "758", value: '"aab"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0 done: seven hashes",
          body:
            "Continuing to `j = 6` gives 20468 (`aabb`), 552637 (`aabba`), 14921201 (`aabbab`) and 402872428 (`aabbaba`). Seven slices, seven distinct hashes.\n\nNo string was ever copied - only integers were updated.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen (hash → substring)",
              entries: [
                { key: "1", value: '"a"' },
                { key: "28", value: '"aa"' },
                { key: "758", value: '"aab"' },
                { key: "20468", value: '"aabb"' },
                { key: "552637", value: '"aabba"' },
                { key: "14921201", value: '"aabbab"' },
                { key: "402872428", value: '"aabbaba"', state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "|seen|", value: "7" }] },
          ],
        },
        {
          title: "i = 1: a again → h = 1 is taken",
          body:
            "The outer loop resets `h = 0` and starts a new substring at index 1. Its first slice is again `a`, so the hash is again `1`.\n\nA set stores one copy of 1, so nothing changes - exactly like the duplicate slice in the brute-force version.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "in", right: "seen", result: "True", verdictText: "duplicate hash → no new entry" },
            {
              kind: "hash",
              label: "seen (hash → substring)",
              entries: [
                { key: "1", value: '"a"', state: "found" },
                { key: "28", value: '"aa"' },
                { key: "758", value: '"aab"' },
                { key: "20468", value: '"aabb"' },
                { key: "552637", value: '"aabba"' },
                { key: "14921201", value: '"aabbab"' },
                { key: "402872428", value: '"aabbaba"' },
              ],
            },
          ],
        },
        {
          title: "i = 1, j = 2: ab → h = 1·27 + 2 = 29",
          body:
            "Same start `i = 1`, next character `b`: `1 * 27 + 2 = 29`, a hash we have not stored. `ab` is a genuinely new substring.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 1, to: 2 },
              states: { 0: "muted", 1: "active", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", label: "h = h·27 + digit", left: "1", op: "× 27 +", right: "2", result: "29" },
            {
              kind: "hash",
              label: "seen (hash → substring)",
              entries: [
                { key: "1", value: '"a"' },
                { key: "28", value: '"aa"' },
                { key: "758", value: '"aab"' },
                { key: "20468", value: '"aabb"' },
                { key: "552637", value: '"aabba"' },
                { key: "14921201", value: '"aabbab"' },
                { key: "402872428", value: '"aabbaba"' },
                { key: "29", value: '"ab"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the number of hashes",
          body:
            "After all 28 slices the set holds 21 hashes, so the answer is **21** - the same count as before, with O(1) work per slice.\n\nOne caveat: two different substrings could in theory hash to the same number. Double hashing (or comparing the strings on a hit) makes the result exact.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "O(n²) time, O(n²) memory",
            text: "28 slices → 28 integer updates. The set of hashes is the only memory cost, one entry per distinct substring.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            { kind: "answer", label: "return", value: "21", sub: "21 distinct hashes from 28 slices" },
          ],
        },
      ],
    },
    {
      id: "suffix-trie",
      name: "Suffix trie",
      tagline: "Walk every suffix down a trie: each edge you must create is a substring you have never seen.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "count = 0",
        "trie = {}",
        "for i in range(n):",
        "    curr = trie",
        "    for j in range(i, n):",
        "        if s[j] not in curr:",
        "            count += 1",
        "            curr[s[j]] = {}",
        "        curr = curr[s[j]]",
        "return count",
      ],
      code: `def count_distinct(s):
    count = 0
    trie = {}
    for i in range(len(s)):
        curr = trie
        for j in range(i, len(s)):
            if s[j] not in curr:
                count += 1
                curr[s[j]] = {}
            curr = curr[s[j]]
    return count`,
      steps: [
        {
          title: "Every substring is a path",
          body:
            "Insert all suffixes into a trie, starting each one at the root. A node is reached by spelling a prefix, so **every non-root node is exactly one distinct substring**.\n\nCount the nodes you create and you have counted the distinct substrings. The root exists for free; `count = 0` and `i = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "list", label: "trie path", nodes: ["root"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "i = 0, j = 0: create a",
          body:
            "`curr` starts at the root, which has no children yet. The edge `a` is missing, so a node is created: `count = 1` and the path is `root → a`.\n\nThis node stands for the substring `a`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
            },
            { kind: "list", label: "trie path", nodes: ["root", "a"], states: { 0: "visited", 1: "found" } },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "i = 0, j = 1: create aa",
          body:
            "From node `a`, the next character is `a` again. Node `a` has no `a` child, so another node is created: `count = 2`, path `root → a → aa`.\n\nThe edge from the root to `a` already existed - only new edges cost a count.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "list", label: "trie path", nodes: ["root", "a", "aa"], states: { 0: "visited", 1: "visited", 2: "found" } },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "i = 0 done: the aabbaba branch",
          body:
            "Continuing to `j = 6` creates `aab`, `aabb`, `aabba`, `aabbab`, `aabbaba` - one node per prefix of the suffix. `count` reaches 7.\n\nThe whole path is a single branch of the trie; the next suffix will reuse its first node and branch off.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "trie path",
              nodes: ["root", "a", "aa", "aab", "aabb", "aabba", "aabbab", "aabbaba"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "7" }] },
          ],
        },
        {
          title: "i = 1: reuse a, create ab",
          body:
            "Start the next suffix at the root. `s[1] = a` already has an edge, so we simply follow it - no count. Then `s[2] = b`: node `a` has no `b` child, so `ab` is created: `count = 8`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 1, to: 2 },
              states: { 0: "muted", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "list", label: "trie path", nodes: ["root", "a", "ab"], states: { 0: "visited", 1: "visited", 2: "found" } },
            { kind: "vars", items: [{ name: "count", value: "8" }] },
          ],
        },
        {
          title: "i = 1 done: count = 12",
          body:
            "The rest of this suffix creates `abb`, `abba`, `abbab`, `abbaba` - four more nodes, so `count` is 12.\n\nNotice how much of the work is shared: every suffix beginning with `a` reuses the root's `a` edge.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "trie path",
              nodes: ["root", "a", "ab", "abb", "abba", "abbab", "abbaba"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "12" }] },
          ],
        },
        {
          title: "i = 2 and 3: the b branch",
          body:
            "Start 2 begins with `b`, unseen at the root, so a `b` node is created and then `bb`, `bba`, `bbab`, `bbaba`: +5 → 17.\n\nStart 3 reuses `b` but creates `ba`, `bab`, `baba`: +3 → 20.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 3, to: 6 },
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 4: "active", 5: "active", 6: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "list", label: "trie path", nodes: ["root", "b", "ba", "bab", "baba"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" } },
            { kind: "vars", items: [{ name: "count", value: "20" }] },
          ],
        },
        {
          title: "i = 4: the last new node is aba",
          body:
            "Start 4 walks `a` (exists), `ab` (exists), `aba` (created): `count = 21`. Starts 5 and 6 are entirely old paths, so nothing changes.\n\nEvery distinct substring now owns exactly one node.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              window: { from: 4, to: 6 },
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 5: "active", 6: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "list", label: "trie path", nodes: ["root", "a", "ab", "aba"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" } },
            { kind: "vars", items: [{ name: "count", value: "21" }] },
          ],
        },
        {
          title: "Return count = 21",
          body:
            "`count` only ever incremented when an edge had to be created, and each distinct substring corresponds to exactly one such edge. The answer is **21**.\n\nEach of the O(n²) characters of all suffixes is touched once, so the time is O(n²) - and the trie holds one node per distinct substring.",
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Nodes = distinct substrings + 1",
            text: "This is the reference approach: count the trie nodes. It is exact - no hash collisions - and needs no comparisons between long strings.",
          },
          visual: [
            {
              kind: "hash",
              label: "trie - one node per distinct substring",
              entries: [
                { key: "root", value: "2 children: a, b" },
                { key: "a", value: "2 children: a, b" },
                { key: "aa", value: "1 child: b" },
                { key: "ab", value: "2 children: b, a" },
                { key: "b", value: "2 children: b, a" },
                { key: "ba", value: "1 child: b" },
                { key: "…", value: "16 more nodes", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "21", sub: "21 non-root trie nodes" },
          ],
        },
      ],
    },
    {
      id: "suffix-array-lcp",
      name: "Suffix array + LCP",
      tagline: "Sort the suffixes: a repeated substring is exactly a shared prefix with the previous suffix.",
      time: "O(n² log n) here · O(n log n) with doubling + Kasai",
      space: "O(n) extra",
      pseudocode: [
        "sa = sorted(range(n), key=lambda i: s[i:])",
        "rank[i] = position of i in sa",
        "lcp, h = [0] * n, 0",
        "for i in range(n):",
        "    if rank[i] > 0:",
        "        j = sa[rank[i] - 1]",
        "        while s[i + h] == s[j + h]:",
        "            h += 1",
        "        lcp[rank[i]] = h",
        "    h = max(h - 1, 0)",
        "return n * (n + 1) // 2 - sum(lcp)",
      ],
      code: `def count_distinct(s):
    n = len(s)
    sa = sorted(range(n), key=lambda i: s[i:])
    rank = [0] * n
    for pos, i in enumerate(sa):
        rank[i] = pos
    lcp, h = [0] * n, 0
    for i in range(n):
        if rank[i]:
            j = sa[rank[i] - 1]
            while i + h < n and j + h < n and s[i + h] == s[j + h]:
                h += 1
            lcp[rank[i]] = h
        h = max(h - 1, 0)
    return n * (n + 1) // 2 - sum(lcp)`,
      steps: [
        {
          title: "Sort the suffixes",
          body:
            "There are `n = 7` suffixes - each start index to the end of `s`. Sort them lexicographically: the shortest `a` comes first, `bbaba` last.\n\nThe cell text is the suffix, the small number under it is where it starts.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sa - sorted suffixes",
              values: ["a", "aabbaba", "aba", "abbaba", "ba", "baba", "bbaba"],
              indexLabels: [6, 0, 4, 1, 5, 3, 2],
              states: { 0: "active" },
              caption: "indexLabels = the start index of each suffix",
            },
            { kind: "vars", items: [{ name: "n", value: "7" }, { name: "suffixes", value: "7" }] },
          ],
        },
        {
          title: "rank: where each start sits",
          body:
            "Invert the array: `rank[i]` is the position of suffix `i` in `sa`. For example suffix 0 (`aabbaba`) sits at position 1, and suffix 6 (`a`) sits at position 0.\n\nNeighbours in `sa` are now the suffixes that share the longest prefixes - that is what LCP exploits.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "rank[i]",
              values: [1, 3, 6, 5, 2, 4, 0],
              states: { 0: "active", 6: "found" },
              caption: "rank[0] = 1, rank[6] = 0",
            },
            {
              kind: "array",
              label: "sa in order",
              values: [6, 0, 4, 1, 5, 3, 2],
              caption: "start index at each rank",
            },
          ],
        },
        {
          title: "LCP(a, aabbaba) = 1",
          body:
            "For the suffix at rank 1 (`aabbaba`, start 0) compare against the previous one (`a`, start 6), character by character: `a = a`, then the shorter suffix runs out.\n\nLCP is **1**: the substring `a` appears in both. So 1 of the 28 slices is a repeat.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "previous: a", chars: true, values: ["a"], states: { 0: "found" } },
            {
              kind: "array",
              label: "current: aabbaba",
              chars: true,
              values: S,
              states: { 0: "found", 1: "compare" },
            },
            { kind: "calc", left: '"a"', op: "vs", right: '"aabbaba"', result: "LCP 1", verdictText: "one shared prefix: a" },
          ],
        },
        {
          title: "Kasai's shortcut: keep h - 1",
          body:
            "Naively each suffix restarts the comparison at 0. But if suffix `i` matched `h` characters with its neighbour, then suffix `i + 1` - the same string minus its first character - matches at least `h - 1` with its own neighbour.\n\nHere `abbaba` matched `ab` with `aba` (`h = 2`), so the next start `bbaba` enters its round with `h - 1 = 1`: the leading `b` is known to match `baba` before a single character is compared. That is how the whole LCP pass stays O(n).",
          pseudoLine: 10,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Why h only shrinks by one",
            text: "Dropping the first character can spoil at most one character of a common prefix - so h - 1 characters are still known to match.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "h after matching abbaba", value: "2" },
                { name: "next i", value: "2" },
                { name: "h carried in", value: "1", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "current: bbaba",
              chars: true,
              values: ["b", "b", "a", "b", "a"],
              states: { 0: "found", 1: "compare" },
            },
            {
              kind: "array",
              label: "previous: baba",
              chars: true,
              values: ["b", "a", "b", "a"],
              states: { 0: "found", 1: "compare" },
            },
          ],
        },
        {
          title: "aba vs abbaba: LCP = 2",
          body:
            "Rank 3 is `abbaba` (start 1); its predecessor is `aba` (start 4). Compare: `a = a`, `b = b`, then `b` vs `a` differs.\n\nLCP = **2**, so the prefix `ab` was already counted when the previous suffix contributed its substrings - it is a repeat.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "previous: aba", chars: true, values: ["a", "b", "a"], states: { 0: "found", 1: "found", 2: "compare" } },
            {
              kind: "array",
              label: "current: abbaba",
              chars: true,
              values: ["a", "b", "b", "a", "b", "a"],
              states: { 0: "found", 1: "found", 2: "compare" },
            },
            { kind: "calc", left: '"aba"', op: "vs", right: '"abbaba"', result: "LCP 2", verdictText: "shared prefix: ab" },
          ],
        },
        {
          title: "ba vs baba: LCP = 2",
          body:
            "Rank 5 is `baba` (start 3) after `ba` (start 5): both characters `b`, `a` match before `baba` continues alone.\n\nLCP = **2** again. `ba` is a repeat of a substring already contributed by the suffix `ba`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "previous: ba", chars: true, values: ["b", "a"], states: { 0: "found", 1: "found" } },
            {
              kind: "array",
              label: "current: baba",
              chars: true,
              values: ["b", "a", "b", "a"],
              states: { 0: "found", 1: "found", 2: "compare", 3: "compare" },
            },
            { kind: "calc", left: '"ba"', op: "vs", right: '"baba"', result: "LCP 2", verdictText: "shared prefix: ba" },
          ],
        },
        {
          title: "Sum the LCPs, subtract from 28",
          body:
            "The full LCP array by rank is `[0, 1, 1, 2, 0, 2, 1]`; the last LCP is 1 (`bbaba` vs `baba` shares `b`). Sum = **7** - the number of repeated slices.\n\nCounting every suffix's substrings gives 7·8/2 = 28; remove the 7 repeats and **21** distinct substrings remain.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "lcp - indexed by rank",
              values: [0, 1, 1, 2, 0, 2, 1],
              states: { 5: "found" },
              caption: "lcp[5] = 2 was just computed",
            },
            { kind: "calc", label: "n·(n+1)/2 − sum(lcp)", left: "28", op: "−", right: "7", result: "21", verdict: "match", verdictText: "21 distinct substrings" },
            { kind: "answer", label: "return", value: "21", sub: "28 − (1+1+2+0+2+1)" },
          ],
        },
      ],
    },
  ],
};
