import type { Lesson } from "../../lib/types";

const word = ["a", "b", "a"];

export const numberOfWonderfulSubstrings: Lesson = {
  question: 1915,
  statement:
    "A **wonderful** string is one where at most one letter appears an odd number of times. Given `word`, made of the first ten lowercase letters, return the number of wonderful non-empty substrings. Equal substrings at different positions count separately.",
  example: {
    input: 'word = "aba"',
    output: "4",
    explanation: '"a", "b", "a" and "aba" are wonderful; "ab" and "ba" are not.',
  },
  tags: ["Bit Manipulation", "Hash Table", "String", "Prefix Sum"],
  approaches: [
    {
      id: "check-every-substring",
      name: "Check every substring",
      tagline: "Enumerate all substrings and count each one's odd letters - the literal definition.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in 0 … n-1:",
        "    for j in i+1 … n:",
        "        sub = word[i:j]",
        "        odd = number of letters in sub with an odd count",
        "        if odd ≤ 1: total += 1",
        "return total",
      ],
      code: `def wonderful_substrings(word):
    total = 0
    for i in range(len(word)):
        for j in range(i + 1, len(word) + 1):
            sub = word[i:j]
            odd = 0
            for ch in set(sub):
                if sub.count(ch) % 2:
                    odd += 1
            if odd <= 1:
                total += 1
    return total`,
      steps: [
        {
          title: "All 6 substrings of aba",
          body:
            "A substring is wonderful when **at most one** of its letters has an odd count. With `n = 3` there are `3·4/2 = 6` substrings - just test them all.\n\nEach test counts how often every letter appears inside the current window.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "substrings", value: "6" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: 'Check "a" - wonderful',
          body:
            'The window holds one letter: `a` appears once. One odd letter is allowed, so "a" is wonderful and `total` becomes 1.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "counts in window", entries: [{ key: "a", value: "1", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "odd", value: "1" },
                { name: "wonderful?", value: "yes", state: "found" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: 'Check "ab" - not wonderful',
          body:
            'Now `a` and `b` each appear once: **two** odd letters, which is one too many. The window is skipped and `total` stays 1.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 0: "compare", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "counts in window",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "odd", value: "2", state: "muted" },
                { name: "wonderful?", value: "no", state: "muted" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: 'Check "aba" - wonderful',
          body:
            '`a` appears twice (even) and `b` once (odd): exactly one odd letter. "aba" is wonderful, `total` becomes 2.\n\nNotice that the whole window only needs the parity of each count.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "counts in window",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "odd", value: "1" },
                { name: "wonderful?", value: "yes", state: "found" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: 'Check "b" - wonderful',
          body: '`i` moves to 1 and the window restarts there: `b` occurs once, so "b" is wonderful. `total` becomes 3.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 1, to: 1 },
            },
            { kind: "hash", label: "counts in window", entries: [{ key: "b", value: "1", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "odd", value: "1" },
                { name: "wonderful?", value: "yes", state: "found" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: 'Check "ba" - not wonderful',
          body: '`b` and `a` both occur once: two odd letters, so "ba" is rejected.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 1: "compare", 2: "active" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "counts in window",
              entries: [
                { key: "b", value: "1" },
                { key: "a", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "odd", value: "2", state: "muted" },
                { name: "wonderful?", value: "no", state: "muted" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: 'Check "a" - wonderful',
          body:
            'The last window is the single `a` at index 2. `total` becomes 4, so the answer is 4 wonderful substrings.\n\nThis works, but for `n = 10⁵` it checks ~5·10⁹ windows. The next approach grows a window incrementally instead of recounting it.',
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 2: "active" },
              window: { from: 2, to: 2 },
            },
            { kind: "hash", label: "counts in window", entries: [{ key: "a", value: "1", state: "active" }] },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "a · b · a · aba",
            },
          ],
        },
      ],
    },
    {
      id: "grow-from-each-start",
      name: "Grow from each start",
      tagline: "Fix i, extend j, and update the odd-letter count by flipping one letter at a time.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in 0 … n-1:",
        "    parity[10] = 0, odd = 0",
        "    for j in i … n-1:",
        "        flip parity of word[j]",
        "        odd += 1 if word[j] is now odd else -1",
        "        if odd ≤ 1: total += 1",
        "return total",
      ],
      code: `def wonderful_substrings(word):
    total = 0
    for i in range(len(word)):
        parity = [0] * 10
        odd = 0
        for j in range(i, len(word)):
            c = ord(word[j]) - ord('a')
            parity[c] ^= 1
            odd += 1 if parity[c] else -1
            if odd <= 1:
                total += 1
    return total`,
      steps: [
        {
          title: "Extend instead of recount",
          body:
            "Keep the window `i … j` and slide `j` to the right. Adding one letter flips exactly one parity, so `odd` changes by ±1 - no recounting needed.\n\nStart with `i = 0` and an empty parity array.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "odd", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add a: odd = 1",
          body:
            "`parity[a]` flips from 0 to 1, so `odd` goes 0 → 1. One odd letter is allowed: `total` becomes 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "parity (1 = odd count)", entries: [{ key: "a", value: "1", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "odd", value: "1" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Add b: odd = 2, skip",
          body:
            "`parity[b]` flips to 1, so `odd` goes 1 → 2. The window `ab` is not wonderful.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 0: "compare", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "parity (1 = odd count)",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "odd", value: "2", state: "muted" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Add a again: odd = 1",
          body:
            "The second `a` flips `parity[a]` back to 0, so `odd` drops 2 → 1. The window `aba` is wonderful: `total` becomes 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "parity (1 = odd count)",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "odd", value: "1" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 1: start fresh",
          body:
            "Moving `i` right resets the parity array to zeros - the window no longer contains the first `a`.\n\nAdding `b` gives `odd = 1`, so `total` becomes 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 1 },
            },
            { kind: "hash", label: "parity (1 = odd count)", entries: [{ key: "b", value: "1", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "odd", value: "1" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Add a: odd = 2, skip",
          body: "`ba` has two odd letters - rejected.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 1: "compare", 2: "active" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "parity (1 = odd count)",
              entries: [
                { key: "b", value: "1" },
                { key: "a", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "odd", value: "2", state: "muted" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 2: last a",
          body:
            "The final window is just `a`: `odd = 1`, so `total` becomes 4.\n\nEvery start still scans the rest of the string, giving O(n²) windows. The optimal approach avoids visiting each window at all.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 2: "active" },
              window: { from: 2, to: 2 },
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "O(n²) time · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-mask-counts",
      name: "Prefix masks + counts",
      tagline: "One 10-bit mask per prefix: a substring is wonderful iff its two masks are equal or differ by one bit.",
      time: "O(n · 10)",
      space: "O(2¹⁰)",
      pseudocode: [
        "count[0] = 1, mask = total = 0",
        "for ch in word:",
        "    mask ^= bit of ch",
        "    total += count[mask]            # 0 odd letters",
        "    for b in 0 … 9:",
        "        total += count[mask ^ (1 << b)]   # exactly 1 odd",
        "    count[mask] += 1",
        "return total",
      ],
      code: `def wonderful_substrings(word):
    count = [0] * 1024
    count[0] = 1
    mask = total = 0
    for ch in word:
        mask ^= 1 << (ord(ch) - ord('a'))
        total += count[mask]
        for b in range(10):
            total += count[mask ^ (1 << b)]
        count[mask] += 1
    return total`,
      steps: [
        {
          title: "Prefix masks: 1 bit per letter",
          body:
            "Let `mask` be the parity of every letter in the prefix so far - bit `b` is 1 when letter `b` appeared an odd number of times.\n\nA substring between two prefixes is wonderful exactly when the XOR of their masks is 0 (all letters even) or a single bit (one letter odd). So we only need to remember **how many prefixes** had each mask, starting with the empty prefix `count[0] = 1`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "word", values: word, chars: true },
            {
              kind: "hash",
              label: "count[mask] - prefixes seen",
              entries: [{ key: "00 · even", value: "1", state: "active" }],
              emptyHint: "only the empty prefix so far",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "00" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "a: mask 00 ^ 01 = 01",
          body:
            "Bit 0 stands for `a`, so reading `a` flips it: `00 ^ 01 = 01`.\n\nNow look up how many earlier prefixes had this mask: `count[01] = 0` - no even-parity substring ends here. Then look for one-odd masks by flipping each bit: `count[00] = 1`, so `total` becomes 1 (the substring `a`). Finally store the new prefix: `count[01] = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "mask ^= bit of a", left: "00", op: "^", right: "01", result: "01" },
            {
              kind: "hash",
              label: "count[mask] - prefixes seen",
              entries: [
                { key: "00 · even", value: "1", state: "found" },
                { key: "01 · a", value: "1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "01" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "b: mask 01 ^ 10 = 11",
          body:
            "Reading `b` flips bit 1: `01 ^ 10 = 11`.\n\n`count[11] = 0`; flipping bit 0 gives `count[10] = 0`; flipping bit 1 gives `count[01] = 1` - that prefix is the one after `a`, so the substring between them is `b`. `total` becomes 2, and `count[11]` becomes 1.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 1: "active" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "mask ^= bit of b", left: "01", op: "^", right: "10", result: "11" },
            {
              kind: "hash",
              label: "count[mask] - prefixes seen",
              entries: [
                { key: "00 · even", value: "1" },
                { key: "01 · a", value: "1", state: "found" },
                { key: "11 · ab", value: "1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "11" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "a again: mask 11 ^ 01 = 10",
          body:
            "The last `a` flips bit 0 once more: `11 ^ 01 = 10`. The prefix mask is now `10` - only `b` has an odd count in `aba`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 2: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "mask ^= bit of a", left: "11", op: "^", right: "01", result: "10" },
            {
              kind: "vars",
              items: [{ name: "mask", value: "10", state: "active" }],
            },
          ],
        },
        {
          title: "Two matching prefixes: +2",
          body:
            "`count[10] = 0`, but flipping bit 0 matches `count[11] = 1` (substring `a`, the last character) and flipping bit 1 matches `count[00] = 1` (substring `aba`).\n\n`total` grows by 2 to 4. The loop would visit the other 8 bits and find zeros; then `count[10]` is stored as 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count[mask] - prefixes seen",
              entries: [
                { key: "00 · even", value: "1", state: "found" },
                { key: "01 · a", value: "1" },
                { key: "11 · ab", value: "1", state: "found" },
                { key: "10 · b", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "matches for mask 10", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [{ name: "total", value: "4", state: "found" }],
            },
          ],
        },
        {
          title: "Answer: 4 in O(n · 10)",
          body:
            "Each character does one mask update, one lookup for the even case, ten lookups for the one-odd cases, and one increment - constant work per character.\n\nThe same code handles 10⁵ characters and any word over `a` … `j`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word",
              values: word,
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "final count table",
              entries: [
                { key: "00 · even", value: "1" },
                { key: "01 · a", value: "1" },
                { key: "11 · ab", value: "1" },
                { key: "10 · b", value: "1" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "O(n · 10) time · O(2¹⁰) space",
            },
          ],
        },
      ],
    },
  ],
};
