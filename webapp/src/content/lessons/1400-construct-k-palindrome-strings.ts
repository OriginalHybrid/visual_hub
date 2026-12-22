import type { Lesson } from "../../lib/types";

export const constructKPalindromeStrings: Lesson = {
  question: 1400,
  statement:
    "Given a string `s` and an integer `k`, return `true` if you can use every character of `s` exactly once to build exactly `k` non-empty palindrome strings, and `false` otherwise.",
  example: {
    input: 's = "annabelle", k = 2',
    output: "true",
    explanation:
      'One valid split is "anna" + "elble": a and n pair up in the first, e and l pair up in the second around the middle b.',
  },
  tags: ["String", "Hash Table", "Greedy", "Counting"],
  approaches: [
    {
      id: "backtracking",
      name: "Assign every character",
      tagline: "Try every way to drop the characters into k buckets and check each bucket.",
      time: "O(kⁿ)",
      space: "O(n + k)",
      pseudocode: [
        "if k > len(s): return False      # one char per palindrome",
        "groups = k empty multisets",
        "def place(i):",
        "    if i == len(s):",
        "        return every group non-empty and with <= 1 odd count",
        "    for g in groups:",
        "        g.add(s[i])",
        "        if place(i + 1): return True",
        "        g.remove(s[i])              # undo, try the next group",
        "    return False",
        "return place(0)",
      ],
      code: `from collections import Counter
def can_construct(s, k):
    if k > len(s):
        return False
    groups = [Counter() for _ in range(k)]
    def place(i):
        if i == len(s):
            return all(g and sum(v % 2 for v in g.values()) <= 1
                       for g in groups)
        for g in groups:
            g[s[i]] += 1
            if place(i + 1):
                return True
            g[s[i]] -= 1
        return False
    return place(0)`,
      steps: [
        {
          title: "The definition, tried literally",
          body:
            "A finished group of letters can form **one** palindrome exactly when at most one of its letters has an odd count - every other letter pairs up around the middle.\n\nSo the most literal solution tries every assignment of characters to `k` buckets, then checks each bucket. To keep the recursion small we trace `s = \"aab\", k = 2` - the canonical `annabelle` is the same idea with far more branches.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "group 0", entries: [], emptyHint: "empty" },
            { kind: "hash", label: "group 1", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "len(s)", value: "3" }] },
          ],
        },
        {
          title: "place(0): a → group 0",
          body:
            "`place(0)` looks at `s[0] = 'a'` and, for the first try, puts it in group 0. Then it recurses on the next index.\n\nGreedy first bucket - no thought about the future yet.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "place(1)", state: "active" }, { name: "place(0)", state: "waiting" }] },
            { kind: "hash", label: "group 0", entries: [{ key: "a", value: "1", state: "new" }] },
            { kind: "hash", label: "group 1", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "place(1): a → group 0 again",
          body:
            "The second `'a'` also goes into group 0 first. It now holds `a` twice - a pair, which is harmless for palindrome-ness.\n\nStill nothing has been decided: the check happens only at the leaf.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(2)", state: "active" },
                { name: "place(1)", state: "waiting" },
                { name: "place(0)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "group 0", entries: [{ key: "a", value: "2" }] },
            { kind: "hash", label: "group 1", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "place(2): b → group 0",
          body:
            "The last character `'b'` is placed into group 0 as well, and the recursion reaches `i = 3 = len(s)`.\n\nThat triggers the leaf check.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(3)", state: "active" },
                { name: "place(2)", state: "waiting" },
                { name: "place(1)", state: "waiting" },
                { name: "place(0)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "group 0", entries: [{ key: "a", value: "2" }, { key: "b", value: "1" }] },
            { kind: "hash", label: "group 1", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Leaf check fails: group 1 is empty",
          body:
            "Evaluate the condition for each group. Group 0: `a:2, b:1` - one odd count, so it could be a palindrome. Group 1: empty - an empty string is not a palindrome.\n\n`all(...)` returns **False**, so the recursion backtracks.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(3)", state: "returning" },
                { name: "place(2)", state: "waiting" },
                { name: "place(1)", state: "waiting" },
                { name: "place(0)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "group 0", entries: [{ key: "a", value: "2" }, { key: "b", value: "1", state: "active" }] },
            { kind: "hash", label: "group 1", entries: [], emptyHint: "empty → not a palindrome" },
            { kind: "vars", items: [{ name: "all(...)", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Undo: remove b from group 0",
          body:
            "Line 14 takes `'b'` back out, restoring group 0 to `a:2`. This undo is what makes the search exhaustive - every assignment is explored exactly once.\n\nNext, the loop tries group 1 for the same character.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "hash", label: "group 0", entries: [{ key: "a", value: "2" }] },
            { kind: "hash", label: "group 1", entries: [], emptyHint: "empty - b was removed" },
          ],
        },
        {
          title: "b → group 1 instead",
          body:
            "The loop moves on: `'b'` is added to group 1 and `place(3)` is called again.\n\nGroup 0 is `a:2` and group 1 is `b:1` - both non-empty, one odd count each at most.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(3)", state: "active" },
                { name: "place(2)", state: "waiting" },
                { name: "place(1)", state: "waiting" },
                { name: "place(0)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "group 0", entries: [{ key: "a", value: "2" }] },
            { kind: "hash", label: "group 1", entries: [{ key: "b", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Leaf check passes → True",
          body:
            "Now `all(...)` sees two non-empty groups with at most one odd count each: `{a, a}` is `\"aa\"` and `{b}` is `\"b\"`. Every group is a palindrome, so the answer is **True**.\n\nIt works, but it is exponential: `k` groups and `n` characters give up to `kⁿ` assignments. For `annabelle` with `k = 2` that is already 2⁹ leaves in the worst case.",
          pseudoLine: 5,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Exponential search",
            text: "The check is exact but the branching factor is k per character. LeetCode's n can be 10⁵, so this can never pass - we need a counting argument instead.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(3)", state: "returning" },
                { name: "place(2)", state: "waiting" },
                { name: "place(1)", state: "waiting" },
                { name: "place(0)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "group 0", entries: [{ key: "a", value: "2", state: "found" }] },
            { kind: "hash", label: "group 1", entries: [{ key: "b", value: "1", state: "found" }] },
            { kind: "answer", label: "return", value: "True", sub: 'for s = "aab", k = 2' },
          ],
        },
      ],
    },
    {
      id: "odd-and-length",
      name: "Odd count + length bounds",
      tagline: "Count the letters with odd frequency: it is the minimum number of palindromes, and len(s) is the maximum.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = frequencies of s",
        "odd = number of characters with an odd count",
        "return odd <= k and k <= len(s)",
      ],
      code: `from collections import Counter
def can_construct(s, k):
    count = Counter(s)
    odd = sum(v % 2 for v in count.values())
    return odd <= k <= len(s)`,
      steps: [
        {
          title: "Count the letters",
          body:
            'Take `s = "annabelle", k = 2`. First tally it: `a:2, n:2, b:1, e:2, l:2` - nine characters in five distinct letters.\n\nEverything else follows from these counts.',
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "n", "n", "a", "b", "e", "l", "l", "e"],
            },
            {
              kind: "hash",
              label: "count (letter → frequency)",
              entries: [
                { key: "a", value: "2 · even" },
                { key: "n", value: "2 · even" },
                { key: "b", value: "1 · odd" },
                { key: "e", value: "2 · even" },
                { key: "l", value: "2 · even" },
              ],
            },
          ],
        },
        {
          title: "How many odd counts? 1",
          body:
            "Sum `v % 2` over the five frequencies: `0 + 0 + 1 + 0 + 0 = 1`. Only `b` is odd.\n\nThat single odd letter has to be the middle of some palindrome - it has no partner.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "count (letter → frequency)",
              entries: [
                { key: "a", value: "2 · even" },
                { key: "n", value: "2 · even" },
                { key: "b", value: "1 · odd", state: "active" },
                { key: "e", value: "2 · even" },
                { key: "l", value: "2 · even" },
              ],
            },
            { kind: "vars", items: [{ name: "odd", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Lower bound: 1 ≤ 2",
          body:
            "A palindrome has **at most one** odd count - its middle. So `k` palindromes can absorb at most `k` odd letters, which forces `odd <= k`.\n\nHere `1 <= 2`: one palindrome could hold the `b` middle, and a second is allowed to exist. For `\"leetcode\", k = 3` we would get `odd = 6`, and `6 <= 3` is false.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "odd ≤ k", left: "1", op: "<=", right: "2", result: "True", verdict: "match", verdictText: "enough palindromes for the middles" },
            { kind: "vars", items: [{ name: "odd", value: "1" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "Upper bound: 2 ≤ 9",
          body:
            "Each palindrome is non-empty, so `k` of them need at least `k` characters: `k <= len(s)`.\n\nHere `2 <= 9` - plenty of characters. With `k = 10` the comparison would flip and the answer would be false.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "k ≤ len(s)", left: "2", op: "<=", right: "9", result: "True", verdict: "match", verdictText: "each palindrome gets at least one character" },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "len(s)", value: "9" }] },
          ],
        },
        {
          title: "Both hold - build them",
          body:
            "The two bounds are not just necessary, they are sufficient: start with `odd` palindromes (one per odd letter as a middle), spread all pairs into them, then keep splitting a pair off into a new palindrome until you reach `k`.\n\nFor `k = 2`: `\"anna\"` (a and n pairs) and `\"elble\"` (e and l pairs around b).",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "palindrome 1",
              chars: true,
              values: ["a", "n", "n", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "palindrome 2",
              chars: true,
              values: ["e", "l", "b", "l", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Both inequalities hold, so the function returns **True** with a single O(n) pass and O(1) extra space (at most 26 counters).",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "odd = 1 ≤ k = 2 ≤ 9 = len(s)" },
          ],
        },
      ],
    },
    {
      id: "parity-bitmask",
      name: "Parity bitmask",
      tagline: "XOR one bit per character: the surviving bits are exactly the odd counts.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if k > len(s): return False",
        "mask = 0",
        "for c in s:",
        "    mask ^= 1 << (ord(c) - ord('a'))   # toggle this letter",
        "odd = popcount(mask)",
        "return odd <= k",
      ],
      code: `def can_construct(s, k):
    if k > len(s):
        return False
    mask = 0
    for c in s:
        mask ^= 1 << (ord(c) - ord('a'))
    return mask.bit_count() <= k`,
      steps: [
        {
          title: "First the cheap length check",
          body:
            "Before any counting, rule out the impossible case: `k` non-empty palindromes need at least `k` characters, so if `k > len(s)` return False immediately.\n\nHere `2 <= 9`, so we continue.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "k ≤ len(s)", left: "2", op: "<=", right: "9", result: "True", verdict: "match" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "n", "n", "a", "b", "e", "l", "l", "e"],
            },
          ],
        },
        {
          title: "One bit per letter, mask = 0",
          body:
            "Represent the parity of all 26 letters as one integer: bit `i` is 1 when letter `chr(97 + i)` has appeared an odd number of times.\n\nWe start with `mask = 0b0` - everything even.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "mask", value: "0b0" }] },
            { kind: "hash", label: "parity", entries: [{ key: "a", value: "even" }, { key: "b", value: "even" }, { key: "e", value: "even" }, { key: "l", value: "even" }, { key: "n", value: "even" }] },
          ],
        },
        {
          title: "First a: bit 0 flips on",
          body:
            "For `'a'`, `ord('a') - ord('a') = 0`, so the bit is `1 << 0 = 1` and `mask ^= 1` gives `0b1`.\n\nXOR with 1 toggles: 0 becomes 1, and later 1 becomes 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mask ^= bit", left: "0b0", op: "xor", right: "0b1", result: "0b1" },
            { kind: "vars", items: [{ name: "mask", value: "0b1", state: "active" }] },
            { kind: "hash", label: "parity", entries: [{ key: "a", value: "odd", state: "active" }, { key: "b", value: "even" }, { key: "e", value: "even" }, { key: "l", value: "even" }, { key: "n", value: "even" }] },
          ],
        },
        {
          title: "Second a: XOR cancels it",
          body:
            "The next `'a'` toggles the same bit again: `0b1 XOR 0b1 = 0b0`.\n\nA letter seen twice disappears from the mask automatically - even counts contribute nothing.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "mask ^= bit", left: "0b1", op: "xor", right: "0b1", result: "0b0" },
            { kind: "vars", items: [{ name: "mask", value: "0b0", state: "active" }] },
            { kind: "hash", label: "parity", entries: [{ key: "a", value: "even", state: "new" }, { key: "b", value: "even" }, { key: "e", value: "even" }, { key: "l", value: "even" }, { key: "n", value: "even" }] },
          ],
        },
        {
          title: "After annabelle: mask = 0b10",
          body:
            "Repeating the toggle for all nine characters: `a` and `n` cancel, `e` and `l` cancel, and `b` appears once - bit 1 survives.\n\n`mask = 0b10 = 2`: one odd letter.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "mask", value: "0b10", state: "found" }] },
            { kind: "hash", label: "parity", entries: [{ key: "a", value: "even" }, { key: "b", value: "odd", state: "found" }, { key: "e", value: "even" }, { key: "l", value: "even" }, { key: "n", value: "even" }] },
          ],
        },
        {
          title: "popcount(0b10) = 1",
          body:
            "`bit_count()` counts the 1-bits: one. That is the same `odd` we computed with the Counter - obtained without storing a single frequency.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "odd", value: "1", state: "found" }, { name: "mask", value: "0b10" }] },
          ],
        },
        {
          title: "1 ≤ 2 → return True",
          body:
            "The same bound as before: `odd <= k` (the length check was already done). One odd letter fits into two palindromes.\n\nTime O(n) for the XOR walk, space O(1) - a single 26-bit integer.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "odd ≤ k", left: "1", op: "<=", right: "2", result: "True", verdict: "match" },
            { kind: "answer", label: "return", value: "True", sub: "mask = 0b10 → 1 odd letter ≤ k = 2" },
          ],
        },
      ],
    },
  ],
};
