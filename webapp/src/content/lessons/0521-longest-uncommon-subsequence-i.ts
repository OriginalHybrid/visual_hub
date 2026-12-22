import type { Lesson } from "../../lib/types";

export const longestUncommonSubsequenceI: Lesson = {
  question: 521,
  statement:
    "Given two strings `a` and `b`, return the length of the longest uncommon subsequence between them. A string is an uncommon subsequence when it is a subsequence of exactly one of the two strings. If no such subsequence exists, return `-1`.",
  example: {
    input: 'a = "aba", b = "cdc"',
    output: "3",
    explanation:
      '"aba" is a subsequence of a but not of b, so it is uncommon - and no subsequence of either string can be longer than 3.',
  },
  tags: ["String", "Brainteaser"],
  approaches: [
    {
      id: "all-subsequences",
      name: "All subsequences",
      tagline: "Materialize every subsequence of both strings, then keep the longest one that belongs to exactly one side.",
      time: "O(2^L · L)",
      space: "O(2^L · L)",
      pseudocode: [
        "subs_a = set of every subsequence of a",
        "subs_b = set of every subsequence of b",
        "best = -1",
        "for s in subs_a | subs_b:",
        "    if s is in exactly one of subs_a, subs_b:",
        "        best = max(best, len(s))",
        "return best",
      ],
      code: `def all_subsequences(s):
    subs = set()
    for mask in range(1 << len(s)):
        subs.add("".join(s[i] for i in range(len(s)) if mask >> i & 1))
    return subs

def find_lus_length(a, b):
    subs_a, subs_b = all_subsequences(a), all_subsequences(b)
    best = -1
    for s in subs_a | subs_b:
        if (s in subs_a) != (s in subs_b):
            best = max(best, len(s))
    return best`,
      steps: [
        {
          title: "Bit masks enumerate subsequences",
          body:
            "A subsequence keeps some positions of a string and drops the rest - exactly a bit mask over its indices. For `'aba'` there are 2³ = 8 masks, and they collapse to **7 distinct strings** (the empty one included).\n\nMask `101` keeps positions 0 and 2, producing `'aa'`; masks `001` and `100` both produce `'a'`, so the set stores it once.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: 'a = "aba"',
              chars: true,
              values: ["a", "b", "a"],
              caption: "each position is kept or dropped by one bit of the mask",
            },
            {
              kind: "hash",
              label: "subs_a (non-empty)",
              entries: [
                { key: "a", value: "masks 001, 100" },
                { key: "b", value: "mask 010" },
                { key: "ab", value: "mask 011" },
                { key: "ba", value: "mask 110" },
                { key: "aa", value: "mask 101", state: "active" },
                { key: "aba", value: "mask 111" },
              ],
            },
          ],
        },
        {
          title: "Same enumeration for b",
          body:
            "`'cdc'` also has 8 masks → 7 distinct strings. Both sets are built now, so the answer is simply the longest string that appears in exactly one of them.\n\nThe empty string lives in both sets, so it is never a candidate.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: 'b = "cdc"',
              chars: true,
              values: ["c", "d", "c"],
            },
            {
              kind: "hash",
              label: "subs_b (non-empty)",
              entries: [
                { key: "c", value: "masks 001, 100" },
                { key: "d", value: "mask 010" },
                { key: "cd", value: "mask 011" },
                { key: "dc", value: "mask 110" },
                { key: "cc", value: "mask 101" },
                { key: "cdc", value: "mask 111" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(subs_a)", value: "7" },
                { name: "len(subs_b)", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Candidate 'a': one side only",
          body:
            "The loop visits the union of the two sets; the order is arbitrary because `best` is a maximum. Start with `'a'`.\n\nLook it up in both sets: `'a' ∈ subs_a` (it is a character of `'aba'`) but `'a' ∉ subs_b` (`'cdc'` has no `a`). Exactly one side → uncommon, and the update computes `max(-1, 1) = 1`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: 'a = "aba"',
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: 'b = "cdc"',
              chars: true,
              values: ["c", "d", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "'a' in subs_a", value: "True", state: "found" },
                { name: "'a' in subs_b", value: "False", state: "muted" },
                { name: "best", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Candidate 'ab' → best 2",
          body:
            "`'ab' ∈ subs_a` and `'ab' ∉ subs_b` - one side only again. The length comparison that follows is `max(1, 2) = 2`, so `best` grows to 2.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: 'a = "aba"',
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "'ab' in subs_a", value: "True", state: "found" },
                { name: "'ab' in subs_b", value: "False", state: "muted" },
                { name: "best", value: "2", state: "new" },
              ],
            },
            { kind: "calc", label: "update best", left: "best", op: "←", right: "max(1, 2)", result: "2" },
          ],
        },
        {
          title: "Candidate 'aba' → best 3",
          body:
            "The whole string `'aba'` is in `subs_a` and not in `subs_b`, so the comparison is `max(2, 3) = 3`.\n\nNothing can beat 3 later: every subsequence of either string has length at most 3.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: 'a = "aba"',
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: 'b = "cdc"',
              chars: true,
              values: ["c", "d", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "'aba' in subs_a", value: "True", state: "found" },
                { name: "'aba' in subs_b", value: "False", state: "muted" },
                { name: "best", value: "3", state: "new" },
              ],
            },
            { kind: "calc", label: "update best", left: "best", op: "←", right: "max(2, 3)", result: "3" },
          ],
        },
        {
          title: "Candidate 'cdc' → best stays 3",
          body:
            "`'cdc'` is in `subs_b` only, so the condition is True once more - but the arithmetic keeps the maximum: `max(3, 3) = 3`.\n\nEvery remaining candidate is shorter than 3, so `best` never changes again.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: 'b = "cdc"',
              chars: true,
              values: ["c", "d", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", label: "update best", left: "best", op: "←", right: "max(3, 3)", result: "3" },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "After the whole union is visited, `best = 3`. The witness is `'aba'` itself: it is a subsequence of `a` and not of `b`.",
          pseudoLine: 7,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Equal strings",
            text: "If a == b, the two sets are identical, (s in subs_a) != (s in subs_b) is never True and best stays -1 - e.g. 'aaa' vs 'aaa'.",
          },
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "witness: 'aba'" },
          ],
        },
      ],
    },
    {
      id: "subsequence-scan",
      name: "Subsequence scan",
      tagline: "A whole string is uncommon unless it is a subsequence of the other - check that with two pointers, both ways.",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "for s, other in ((a, b), (b, a)):",
        "    i = 0",
        "    for ch in other:",
        "        if i < len(s) and s[i] == ch:",
        "            i += 1",
        "    if i == len(s): continue    # s is a subsequence → common",
        "    best = max(best, len(s))",
        "return best",
      ],
      code: `def is_subsequence(s, t):
    i = 0
    for ch in t:
        if i < len(s) and s[i] == ch:
            i += 1
    return i == len(s)

def find_lus_length(a, b):
    best = -1
    for s, other in ((a, b), (b, a)):
        if not is_subsequence(s, other):
            best = max(best, len(s))
    return best`,
      steps: [
        {
          title: "First direction: 'aba' against 'cdc'",
          body:
            "Instead of listing subsequences, test the two **whole strings**. `'aba'` is uncommon exactly when it is not a subsequence of `'cdc'`.\n\nTwo pointers: `i` marks the next needed character of `s`, `j` walks `other` once.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s = 'aba' (needed)",
              chars: true,
              values: ["a", "b", "a"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "other = 'cdc'",
              chars: true,
              values: ["c", "d", "c"],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "j = 0: c vs a",
          body:
            "Compare the current characters before deciding anything: `other[0] = 'c'` against `s[0] = 'a'`. They differ, so `i` does not move.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s = 'aba' (needed)",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "other = 'cdc'",
              chars: true,
              values: ["c", "d", "c"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "c", op: "==", right: "a", result: "False" },
          ],
        },
        {
          title: "j = 1: d vs a",
          body: "`'d'` is not the needed `'a'` either - `i` stays at 0 and `'d'` is discarded forever.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s = 'aba' (needed)",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "other = 'cdc'",
              chars: true,
              values: ["c", "d", "c"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "d", op: "==", right: "a", result: "False" },
          ],
        },
        {
          title: "j = 2: c vs a",
          body:
            "Last character of `other`: `'c'` vs `'a'` - different again. The scan is over with `i = 0`.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s = 'aba' (needed)",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "other = 'cdc'",
              chars: true,
              values: ["c", "d", "c"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "c", op: "==", right: "a", result: "False" },
          ],
        },
        {
          title: "0 ≠ 3 → not a subsequence → best 3",
          body:
            "Now the check `i == len(s)`: `0 == 3` is False, so `'aba'` is **not** a subsequence of `'cdc'` - it is uncommon.\n\nThe update line then computes `max(-1, 3) = 3`.",
          pseudoLine: 7,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "subsequence check", left: "i = 0", op: "==", right: "len(s) = 3", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "uncommon?", value: "yes", state: "found" },
                { name: "best", value: "max(-1, 3) = 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second direction: 'cdc' against 'aba'",
          body:
            "Swap the roles. `'cdc'` is scanned against `'aba'`: the needed `'c'` never appears, so `i` ends at 0 again.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s = 'cdc' (needed)",
              chars: true,
              values: ["c", "d", "c"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "other = 'aba'",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "a", op: "==", right: "c", result: "False" },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "`0 == 3` is False again, so `best = max(3, 3) = 3` and the loop ends. Both whole strings were uncommon, so the final maximum is 3.",
          pseudoLine: 9,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Identical strings",
            text: "If a == b, each whole string IS a subsequence of the other, best stays -1, e.g. 'aaa' vs 'aaa'.",
          },
          visual: [
            { kind: "calc", label: "update best", left: "best", op: "←", right: "max(3, 3)", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(n + m) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "length-and-equality",
      name: "Length + equality",
      tagline: "If the strings differ, the longer one is automatically uncommon - so only equality matters.",
      time: "O(min(n, m))",
      space: "O(1)",
      pseudocode: [
        "la, lb = len(a), len(b)",
        "longest = max(la, lb)",
        "if a == b:",
        "    return -1",
        "return longest",
      ],
      code: `def find_lus_length(a, b):
    longest = max(len(a), len(b))
    if a == b:
        return -1
    return longest`,
      steps: [
        {
          title: "Identical pair: a = b = 'aaa'",
          body:
            "Start with the tricky case. Measure first: `len(a) = 3` and `len(b) = 3`, so the longest possible subsequence has length `max(3, 3) = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["a", "a", "a"],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["a", "a", "a"],
            },
            {
              kind: "vars",
              items: [
                { name: "len(a)", value: "3" },
                { name: "len(b)", value: "3" },
              ],
            },
            { kind: "calc", label: "longest", left: "max(3, 3)", op: "=", right: "longest", result: "3" },
          ],
        },
        {
          title: "Compare: 'aaa' == 'aaa'",
          body:
            "Only now compare the strings: `'aaa' == 'aaa'` is True. Every subsequence of `a` is a subsequence of `b` because they are literally the same string.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "aaa", op: "==", right: "aaa", result: "True", verdict: "match", verdictText: "guard fires" },
            {
              kind: "vars",
              items: [
                { name: "longest", value: "3" },
                { name: "shared?", value: "every subsequence", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Nothing is uncommon → -1",
          body:
            "Since both strings are identical, no subsequence belongs to exactly one side - the function returns `-1` even though `longest` is 3.\n\nNow the other input.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "result", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "Main example: a = 'aba', b = 'cdc'",
          body:
            "Measure again: `len(a) = 3`, `len(b) = 3` → `longest = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["a", "b", "a"],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["c", "d", "c"],
            },
            {
              kind: "vars",
              items: [
                { name: "len(a)", value: "3" },
                { name: "len(b)", value: "3" },
              ],
            },
            { kind: "calc", label: "longest", left: "max(3, 3)", op: "=", right: "longest", result: "3" },
          ],
        },
        {
          title: "Compare: 'aba' != 'cdc'",
          body:
            "The equality check is False, so the guard does not fire. And `'aba'` (length 3) cannot be a subsequence of `'cdc'` - a subsequence is never longer than its container, and approach 2 showed the scan fails even at equal length.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "aba", op: "==", right: "cdc", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "longest", value: "3" },
                { name: "witness", value: "'aba' is not in 'cdc'", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "When the strings differ, the longer one - or either one, if the lengths are equal - is an uncommon subsequence: it is a subsequence of itself and cannot fit inside the other. No subsequence can exceed the maximum of the lengths, so 3 is both achievable and the ceiling.",
          pseudoLine: 5,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why the answer is never in between",
            text: "Any candidate length must be ≤ max(len(a), len(b)), and that maximum is achieved. So the answer is either the maximum or -1 - no other value is possible.",
          },
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "max(len(a), len(b)) when a != b" },
          ],
        },
      ],
    },
  ],
};
