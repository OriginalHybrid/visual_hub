import type { Lesson } from "../../lib/types";

export const palindromePermutationII: Lesson = {
  question: 267,
  statement:
    "Given a string `s`, return all the palindromic permutations (without duplicates) of it, in any order. Return an empty list if no palindromic permutation can be formed.",
  example: {
    input: 's = "aabb"',
    output: '["abba", "baab"]',
    explanation: "The letters pair up as a-a and b-b, so the two halves are \"ab\" and \"ba\" - each mirrored gives one palindrome.",
  },
  tags: ["Hash Table", "String", "Backtracking"],
  approaches: [
    {
      id: "all-permutations",
      name: "All permutations, keep palindromes",
      tagline: "Generate every distinct ordering, test each one with the reverse check, keep the winners.",
      time: "O(n! · n)",
      space: "O(n!)",
      pseudocode: [
        "from itertools import permutations",
        "result = []",
        "for perm in set(permutations(s)):",
        "    word = ''.join(perm)",
        "    if word == word[::-1]:",
        "        result.append(word)",
        "return result",
      ],
      code: `from itertools import permutations

def generate_palindromes(s):
    result = []
    for perm in set(permutations(s)):
        word = ''.join(perm)
        if word == word[::-1]:
            result.append(word)
    return result`,
      steps: [
        {
          title: "Enumerate distinct orderings",
          body:
            "A palindromic permutation is simply a permutation that reads the same both ways, so the literal solution generates all of them and filters.\n\n`set()` collapses duplicates: the two `'a'`s and two `'b'`s turn 4! = 24 raw orderings into 4!/(2!·2!) = 6 distinct words.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "b"],
            },
            {
              kind: "array",
              label: "set(permutations(s))",
              values: ["aabb", "abab", "abba", "baab", "baba", "bbaa"],
              caption: "6 distinct orderings - set order is arbitrary",
            },
            {
              kind: "vars",
              items: [
                { name: "raw orderings", value: "4! = 24" },
                { name: "distinct", value: "4!/(2!·2!) = 6" },
              ],
            },
          ],
        },
        {
          title: "Check 'aabb': 'a' vs 'b'",
          body:
            "Take the first candidate and compare the outermost pair: `word[0] = 'a'` and `word[-1] = 'b'`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "a", "b", "b"],
              states: { 0: "compare", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "ends", tone: "amber" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
          ],
        },
        {
          title: "Mismatch → next candidate",
          body:
            "`'aabb' != 'bbaa'`, so nothing is appended - the loop simply continues. For `\"abc\"` every ordering would fail like this and the result would be `[]`.\n\nNext: `'abab'`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: ["aabb", "abab", "abba", "baab", "baba", "bbaa"],
              states: { 0: "out", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "word[::-1]", value: "'bbaa'" },
                { name: "word == word[::-1]", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Check 'abab': 'a' vs 'b'",
          body:
            "Same story - the ends differ, so this candidate is dropped too.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "compare", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "ends", tone: "amber" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False" },
          ],
        },
        {
          title: "Check 'abba': 'a' vs 'a'",
          body:
            "Third candidate: the ends match. But a palindrome needs every mirrored pair to match, not just the first.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: ["aabb", "abab", "abba", "baab", "baba", "bbaa"],
              states: { 0: "out", 1: "out", 2: "active" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "compare", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "ends", tone: "amber" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match", verdictText: "keep checking inward" },
          ],
        },
        {
          title: "Inner 'b' vs 'b' → append",
          body:
            "The next pair inwards is `'b'` vs `'b'` - equal as well. Every mirrored pair matched, so `'abba'` is appended to `result`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "found", 1: "compare", 2: "compare", 3: "found" },
              connectors: [{ from: 1, to: 2, label: "inner", tone: "mint" }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "palindrome" },
            { kind: "array", label: "result", values: ["abba"], states: { 0: "found" } },
          ],
        },
        {
          title: "Check 'baab': 'b' vs 'b'",
          body:
            "`'baab'` is the mirror image of the previous candidate: the ends are `'b'` vs `'b'`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["b", "a", "a", "b"],
              states: { 0: "compare", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "ends", tone: "amber" }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match", verdictText: "keep checking inward" },
          ],
        },
        {
          title: "Inner 'a' vs 'a' → append",
          body:
            "The inner pair matches too, so `'baab'` joins the result. The remaining `'baba'` and `'bbaa'` fail at the ends.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["b", "a", "a", "b"],
              states: { 0: "found", 1: "compare", 2: "compare", 3: "found" },
              connectors: [{ from: 1, to: 2, label: "inner", tone: "mint" }],
            },
            {
              kind: "array",
              label: "result",
              values: ["abba", "baab"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Return two palindromes",
          body:
            "Exactly two of the six orderings are palindromes.\n\nThis costs O(n! · n): every ordering is materialised and checked - and half of each word is pure redundancy. The next approach uses only the first half.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The waste",
            text: "A palindrome is fully determined by its first half. Generating whole words to test them does twice the work for every candidate.",
          },
          visual: [
            { kind: "answer", label: "return", value: '["abba", "baab"]', sub: "2 of 6 orderings are palindromes" },
          ],
        },
      ],
    },
    {
      id: "half-and-mirror",
      name: "Half + mirror",
      tagline: "Count the pairs, permute only the first half, then mirror each half around the centre.",
      time: "O(n · (n/2)!)",
      space: "O(n · (n/2)!) for the result",
      pseudocode: [
        "counts = Counter(s)",
        "mid, half = '', ''",
        "for ch, count in counts.items():",
        "    if count % 2 == 1:",
        "        if mid: return []",
        "        mid = ch",
        "    half += ch * (count // 2)",
        "result = set()",
        "for perm in permutations(half):",
        "    h = ''.join(perm)",
        "    result.add(h + mid + h[::-1])",
        "return sorted(result)",
      ],
      code: `from collections import Counter
from itertools import permutations

def generate_palindromes(s):
    counts = Counter(s)
    mid, half = '', ''
    for ch, count in counts.items():
        if count % 2 == 1:
            if mid:
                return []
            mid = ch
        half += ch * (count // 2)
    result = set()
    for perm in permutations(half):
        h = ''.join(perm)
        result.add(h + mid + h[::-1])
    return sorted(result)`,
      steps: [
        {
          title: "Count characters: a→2, b→2",
          body:
            "A palindrome is symmetric, so every character is used in pairs - at most one can be left over for the centre.\n\nCount first; the counts decide the half, the centre and whether the answer is possible at all.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "b"] },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "2" },
              ],
            },
          ],
        },
        {
          title: "a: 2 % 2 = 0 → no centre",
          body:
            "For `'a'` compute `2 % 2 = 0`. Even → the `if` is skipped, so `mid` stays empty - no character is left without a partner.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "active" },
                { key: "b", value: "2", state: "muted" },
              ],
            },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "mid", value: "''" }] },
          ],
        },
        {
          title: "a: 2 // 2 = 1 half copy",
          body:
            "The pairs are halved: `2 // 2 = 1` copy of `'a'` goes into the half string. The other copy will be the mirror of it.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "new" },
                { key: "b", value: "2", state: "muted" },
              ],
            },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "half", value: "'a'", state: "new" }] },
          ],
        },
        {
          title: "b: same → half = 'ab'",
          body:
            "`'b'` also has 2 copies: `2 % 2 = 0` (no centre) and `2 // 2 = 1` half copy. After the loop `half = 'ab'` and `mid = ''`.\n\nEvery distinct permutation of `half` now produces exactly one palindrome.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "muted" },
                { key: "b", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "''" },
                { name: "half", value: "'ab'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Permute the half: 2! = 2",
          body:
            "Only the 2 characters of `half` are permuted instead of all 4 of `s`: `permutations('ab')` yields `'ab'` and `'ba'`.\n\nOrder is arbitrary - the set and the final sort take care of it.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "array", label: "half", chars: true, values: ["a", "b"] },
            { kind: "array", label: "permutations", values: ["ab", "ba"], caption: "2! = 2 orderings" },
          ],
        },
        {
          title: "Mirror 'ab': 'ab' + '' + 'ba'",
          body:
            "For each half `h` the palindrome is `h + mid + h[::-1]`: `'ab'` + `''` + `'ba'` = `'abba'`.\n\nThe mirror is computed after the half is fixed - the second half never needs a decision of its own.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "array", label: "h", chars: true, values: ["a", "b"], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "'ab'", op: "+", right: "'ba'", result: "'abba'" },
            {
              kind: "array",
              label: "palindrome",
              chars: true,
              values: ["a", "b", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "mirror", tone: "mint" }, { from: 1, to: 2, label: "mirror", tone: "mint" }],
            },
          ],
        },
        {
          title: "Mirror 'ba' → 'baab'",
          body:
            "The second half `'ba'` mirrors to `'ab'`, giving `'baab'`. Both palindromes are added to the set.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "array", label: "h", chars: true, values: ["b", "a"], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "'ba'", op: "+", right: "'ab'", result: "'baab'" },
            {
              kind: "array",
              label: "result (set)",
              values: ["abba", "baab"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Sorted → answer",
          body:
            "The set swallows duplicates and `sorted` fixes the order.\n\nFor `\"abc\"`: the first odd character sets `mid`, the second odd one hits `if mid:` and returns `[]` immediately.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "mid / half",
              entries: [
                { key: "mid", value: "''" },
                { key: "half", value: "'ab'" },
              ],
            },
            { kind: "answer", label: "return", value: '["abba", "baab"]', sub: "only the half was permuted" },
          ],
        },
      ],
    },
    {
      id: "backtrack-half-counts",
      name: "Backtrack on half counts",
      tagline: "Build the half from a count map - each distinct character is tried at most once per level, so no duplicate half can appear.",
      time: "O(n · (n/2)!)",
      space: "O(n) recursion + output",
      pseudocode: [
        "counts = Counter(s)",
        "mid = ''.join(ch for ch in counts if counts[ch] % 2)",
        "if len(mid) > 1: return []",
        "half = {ch: count // 2 for ch, count in counts.items()}",
        "result = []",
        "def backtrack(path):",
        "    if len(path) == len(s) // 2:",
        "        h = ''.join(path)",
        "        result.append(h + mid + h[::-1])",
        "        return",
        "    for ch in half:",
        "        if half[ch]:",
        "            half[ch] -= 1",
        "            path.append(ch)",
        "            backtrack(path)",
        "            path.pop()",
        "            half[ch] += 1",
        "backtrack([])",
        "return result",
      ],
      code: `from collections import Counter

def generate_palindromes(s):
    counts = Counter(s)
    mid = ''.join(ch for ch in counts if counts[ch] % 2)
    if len(mid) > 1:
        return []
    half = {ch: count // 2 for ch, count in counts.items()}
    result = []
    def backtrack(path):
        if len(path) == len(s) // 2:
            h = ''.join(path)
            result.append(h + mid + h[::-1])
            return
        for ch in half:
            if half[ch]:
                half[ch] -= 1
                path.append(ch)
                backtrack(path)
                path.pop()
                half[ch] += 1
    backtrack([])
    return result`,
      steps: [
        {
          title: "Count: a→2, b→2",
          body:
            "Same counting as before - but this time the half is built by backtracking over the counts, so the duplicate halves that `permutations` would generate can never appear.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "b", "b"] },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Odd tally: 0 odds → mid = ''",
          body:
            "Compute `2 % 2 = 0` for both characters: no odd count, so `mid` is empty. A single odd count would become the centre character.\n\nOnly after this tally is anything decided - and with `len(mid) = 0 <= 1`, a palindromic arrangement exists at all.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2 → even", state: "active" },
                { key: "b", value: "2 → even", state: "active" },
              ],
            },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "''" },
                { name: "odd found", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Halve counts → half = {a:1, b:1}",
          body:
            "Each count is halved with `count // 2` for the half map, and a path must reach `len(s) // 2 = 2` characters before it can be mirrored.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "half",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "target", value: "len(s) // 2 = 2" }] },
          ],
        },
        {
          title: "backtrack([]) - root frame",
          body:
            "The recursion builds one half, character by character. Every frame loops over the count map and skips exhausted characters, so identical halves are impossible by construction.",
          pseudoLine: 18,
          codeLine: 22,
          visual: [
            { kind: "stack", label: "path", items: [], topLabel: "top" },
            { kind: "frames", label: "call stack", frames: [{ name: "backtrack([])", args: "path = []", state: "active" }] },
          ],
        },
        {
          title: "Try 'a': half[a] = 1 → take",
          body:
            "Check `half['a'] = 1` - truthy - so the character is consumed: decrement it to 0, push `'a'` and recurse.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "half",
              entries: [
                { key: "a", value: "1 → 0", state: "active" },
                { key: "b", value: "1", state: "muted" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "a" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(['a'])", args: "path = ['a']", state: "active" },
                { name: "backtrack([])", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Next level: try 'b'",
          body:
            "In the child frame `'a'` is now 0 → skipped, and `'b'` is 1 → taken. The path becomes `['a', 'b']`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "half",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "1 → 0", state: "active" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "a" }, { value: "b" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(['a', 'b'])", args: "path = ['a', 'b']", state: "active" },
                { name: "backtrack(['a'])", args: "", state: "waiting" },
                { name: "backtrack([])", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "len(path) = 2 = target → base",
          body:
            "Compute the base condition: `len(path) = 2` and `len(s) // 2 = 2`, so `2 == 2` is True. The half is complete - stop growing.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "path", chars: true, values: ["a", "b"] },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "half complete" },
          ],
        },
        {
          title: "Mirror 'ab' → append 'abba'",
          body:
            "`h = 'ab'`, so `h + mid + h[::-1]` = `'ab' + '' + 'ba'` = `'abba'` is appended, and the frame returns.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "'ab'", op: "+", right: "'ba'", result: "'abba'" },
            { kind: "array", label: "result", values: ["abba"], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(['a', 'b'])", args: "appended 'abba', returning", state: "returning" },
                { name: "backtrack(['a'])", args: "", state: "waiting" },
                { name: "backtrack([])", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: pop 'b', restore b",
          body:
            "Back in the parent, the child's changes are undone: `path.pop()` removes `'b'` and `half['b'] += 1` restores it. With no keys left, this frame returns too; the root then pops `'a'` and restores it the same way.",
          pseudoLine: 17,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "half (after undo)",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "0 → 1", state: "new" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "a" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(['a'])", args: "path = ['a']", state: "active" },
                { name: "backtrack([])", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root tries 'b' → path ['b']",
          body:
            "Everything is restored, so the root loop moves on to `'b'`: `half['b'] = 1` → take it, decrement to 0, push `'b'` and recurse.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "half",
              entries: [
                { key: "a", value: "1", state: "muted" },
                { key: "b", value: "1 → 0", state: "active" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "b" }], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(['b'])", args: "path = ['b']", state: "active" },
                { name: "backtrack([])", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Mirror 'ba' → 'baab'",
          body:
            "In the child frame `'a'` is taken too, so the path `['b', 'a']` reaches the target and mirrors: `'ba' + '' + 'ab'` = `'baab'`. Both palindromes are now in `result`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "'ba'", op: "+", right: "'ab'", result: "'baab'" },
            {
              kind: "array",
              label: "result",
              values: ["abba", "baab"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack(['b', 'a'])", args: "appended 'baab', returning", state: "returning" },
                { name: "backtrack(['b'])", args: "", state: "waiting" },
                { name: "backtrack([])", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return both palindromes",
          body:
            "Backtracking visits each distinct half exactly once - the loop iterates over keys, not positions - so the extra space is just the recursion depth O(n).\n\nFor `\"abc\"`: `mid` would be `'ab'`, and `len(mid) > 1` returns `[]`.",
          pseudoLine: 19,
          codeLine: 23,
          visual: [
            { kind: "answer", label: "return", value: '["abba", "baab"]', sub: "each distinct half once · O(n) recursion" },
          ],
        },
      ],
    },
  ],
};
