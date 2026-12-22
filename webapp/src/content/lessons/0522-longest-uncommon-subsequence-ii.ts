import type { Lesson } from "../../lib/types";

export const longestUncommonSubsequenceII: Lesson = {
  question: 522,
  statement:
    "Given an array of strings `strs`, return the length of the longest uncommon subsequence among them. A string is an uncommon subsequence when it is a subsequence of exactly one of the strings in `strs`. If no such subsequence exists, return `-1`.",
  example: {
    input: 'strs = ["aba","cdc","eae"]',
    output: "3",
    explanation:
      '"aba" is a subsequence of "aba" but of neither "cdc" nor "eae", so it is uncommon with length 3.',
  },
  tags: ["Array", "Hash Table", "Two Pointers", "String", "Sorting"],
  approaches: [
    {
      id: "all-subsequences",
      name: "All subsequences",
      tagline: "Generate every subsequence of every string, count how many strings contain each one, and keep the longest with exactly one owner.",
      time: "O(n² · 2^L · L)",
      space: "O(n · 2^L · L)",
      pseudocode: [
        "candidates = set of every subsequence of every string",
        "best = -1",
        "for cand in candidates:",
        "    owners = [s for s in strs if cand is a subsequence of s]",
        "    if len(owners) == 1:",
        "        best = max(best, len(cand))",
        "return best",
      ],
      code: `def is_subsequence(a, b):
    it = iter(b)
    return all(c in it for c in a)

def find_lus_length(strs):
    candidates = set()
    for s in strs:
        for mask in range(1 << len(s)):
            candidates.add("".join(s[i] for i in range(len(s)) if mask >> i & 1))
    best = -1
    for cand in candidates:
        owners = [s for s in strs if is_subsequence(cand, s)]
        if len(owners) == 1:
            best = max(best, len(cand))
    return best`,
      steps: [
        {
          title: "Collect every subsequence",
          body:
            "Each string contributes 2^len(s) masks. All three here have length 3, so 8 masks each - and after deduplication the union holds **18 distinct candidates** (7 subsequences per string including the empty one; the empty string is shared by all three and `'a'` is shared by `'aba'` and `'eae'`).\n\nThe empty candidate is harmless here: all three strings contain it, so it never has a single owner.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            { kind: "array", label: "strs[0]", chars: true, values: ["a", "b", "a"] },
            { kind: "array", label: "strs[1]", chars: true, values: ["c", "d", "c"] },
            { kind: "array", label: "strs[2]", chars: true, values: ["e", "a", "e"] },
            {
              kind: "vars",
              items: [
                { name: "masks per string", value: "2³ = 8" },
                { name: "distinct candidates", value: "18" },
              ],
            },
          ],
        },
        {
          title: "Candidate 'aba' vs 'cdc'",
          body:
            "For each candidate we count its owners - the strings that contain it as a subsequence. Check `'aba'` against `'cdc'` first.\n\nScan `'cdc'` looking for `'a'`: c no, d no, c no. `i` never moves past 0.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "cand = 'aba' (needed)",
              chars: true,
              values: ["a", "b", "a"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s = 'cdc'",
              chars: true,
              values: ["c", "d", "c"],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "c", op: "==", right: "a", result: "False" },
          ],
        },
        {
          title: "Candidate 'aba' vs 'eae'",
          body:
            "Next owner check: `'eae'`. The `'a'` at index 1 matches, so `i` advances to 1 and now needs `'b'` - but the last character is `'e'`.\n\nThe check fails: `i = 1 ≠ 3`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "cand = 'aba' (needed)",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "s = 'eae'",
              chars: true,
              values: ["e", "a", "e"],
              states: { 0: "out", 1: "found", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "e", op: "==", right: "b", result: "False" },
          ],
        },
        {
          title: "'aba' has one owner → best 3",
          body:
            "Both other strings failed, so `owners = ['aba']` - only the string itself contains it. `len(owners) == 1` is True and `best = max(-1, 3) = 3`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "owners of 'aba'",
              entries: [
                { key: "aba", value: "contains it", state: "found" },
                { key: "cdc", value: "no", state: "muted" },
                { key: "eae", value: "no", state: "muted" },
              ],
            },
            { kind: "calc", label: "update best", left: "best", op: "←", right: "max(-1, 3)", result: "3" },
          ],
        },
        {
          title: "Candidate 'eae' → best stays 3",
          body:
            "`'eae'` is checked against `'aba'` (no `'e'` at all) and `'cdc'` (no `'e'`) - both fail, so it also has a single owner.\n\nThe comparison `max(3, 3) = 3` keeps the current best.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "owners of 'eae'",
              entries: [
                { key: "eae", value: "contains it", state: "found" },
                { key: "aba", value: "no", state: "muted" },
                { key: "cdc", value: "no", state: "muted" },
              ],
            },
            { kind: "calc", label: "update best", left: "best", op: "←", right: "max(3, 3)", result: "3" },
          ],
        },
        {
          title: "Candidate 'aa' → still 3",
          body:
            "A shorter candidate: `'aa'`. It fits in `'aba'` (positions 0 and 2) but not in `'cdc'` (no `'a'`) and not in `'eae'` (only one `'a'`).\n\nOne owner again, but the length comparison `max(3, 2) = 3` changes nothing.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "cand = 'aa' in 'aba'",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "found", 1: "out", 2: "found" },
            },
            { kind: "calc", label: "update best", left: "best", op: "←", right: "max(3, 2)", result: "3" },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Every candidate was examined and the maximum uncommon length is 3.",
          pseudoLine: 7,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "Duplicates break the count",
            text: "For strs = ['aaa', 'aaa'] the candidate 'aaa' has two owners, so it is NOT uncommon - the answer is -1. Owner counts must be taken over the original list, duplicates included.",
          },
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "exponential in the string length" },
          ],
        },
      ],
    },
    {
      id: "sort-and-scan",
      name: "Sort + subsequence scan",
      tagline: "Sort longest first; the first string that no other string contains is the answer.",
      time: "O(n² · L)",
      space: "O(1)",
      pseudocode: [
        "sort strs by length, longest first",
        "for i, s in enumerate(strs):",
        "    contained = False",
        "    for j, t in enumerate(strs):",
        "        if i == j or len(t) < len(s): continue",
        "        if s is a subsequence of t:",
        "            contained = True; break",
        "    if not contained:",
        "        return len(s)",
        "return -1",
      ],
      code: `def is_subsequence(a, b):
    it = iter(b)
    return all(c in it for c in a)

def find_lus_length(strs):
    strs.sort(key=len, reverse=True)
    for i, s in enumerate(strs):
        contained = False
        for j, t in enumerate(strs):
            if i == j or len(t) < len(s):
                continue
            if is_subsequence(s, t):
                contained = True
                break
        if not contained:
            return len(s)
    return -1`,
      steps: [
        {
          title: "Sort longest first",
          body:
            "A string of length L can only be contained in strings of length ≥ L, so checking the longest first lets us return immediately: the first string that no other contains has the maximum possible length.\n\nHere all three have length 3, so the order is unchanged.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "strs (sorted)",
              values: ["aba", "cdc", "eae"],
              caption: "all length 3, so the descending sort changes nothing",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "s", value: "'aba'" },
                { name: "contained", value: "False" },
              ],
            },
          ],
        },
        {
          title: "j = 1: is 'aba' in 'cdc'?",
          body:
            "`j = 0` is the string itself, so it is skipped (`i == j`). For `j = 1`, `len('cdc') = 3` is not smaller than `len('aba') = 3`, so the subsequence scan runs.\n\nScan `'cdc'` for `a`: c no, d no, c no - `i` stays 0, which is not 3.",
          pseudoLine: 6,
          codeLine: 12,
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
              label: "t = 'cdc'",
              chars: true,
              values: ["c", "d", "c"],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "i = 0", op: "==", right: "len(s) = 3", result: "False" },
          ],
        },
        {
          title: "j = 2: is 'aba' in 'eae'?",
          body:
            "Now `t = 'eae'`. The `'a'` at index 1 matches, so `i` becomes 1 and needs `'b'`; the remaining `'e'` does not match.\n\n`i = 1 ≠ 3` → False again, so the inner loop ends with `contained = False`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s = 'aba' (needed)",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "t = 'eae'",
              chars: true,
              values: ["e", "a", "e"],
              states: { 0: "out", 1: "found", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "e", op: "==", right: "b", result: "False" },
          ],
        },
        {
          title: "Not contained → return 3",
          body:
            "`contained` is still False, so `'aba'` is a subsequence of no other string - it is uncommon. Because the list is sorted longest first, its length 3 is the best possible, and the function returns it right away.",
          pseudoLine: 9,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Why the early return is safe",
            text: "Any longer uncommon subsequence would have to come from a longer string, and those were checked first. Equal-length strings can only contain equal strings, and duplicates are caught by i != j.",
          },
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "len('aba') · first not-contained string" },
          ],
        },
      ],
    },
    {
      id: "dedupe-and-skip",
      name: "Dedupe + early exit",
      tagline: "A string that appears twice can never be uncommon - skip duplicates and only compare against strictly longer strings.",
      time: "O(n² · L) worst case",
      space: "O(n)",
      pseudocode: [
        "count = how many times each string appears",
        "order = distinct strings, longest first",
        "for s in order:",
        "    if count[s] > 1: continue      # a duplicate always contains s",
        "    if s is not a subsequence of any longer t:",
        "        return len(s)",
        "return -1",
      ],
      code: `from collections import Counter

def is_subsequence(a, b):
    it = iter(b)
    return all(c in it for c in a)

def find_lus_length(strs):
    count = Counter(strs)
    order = sorted(count, key=len, reverse=True)
    for s in order:
        if count[s] > 1:
            continue
        if all(not is_subsequence(s, t)
               for t in order if len(t) > len(s)):
            return len(s)
    return -1`,
      steps: [
        {
          title: "Count first: ['aaa','aaa','aa']",
          body:
            "The previous approach rescans duplicates that can never win: if a string appears twice, each copy contains the other, so it is never uncommon. Counting first removes them.\n\n`Counter` gives `{'aaa': 2, 'aa': 1}` and the distinct order, longest first, is `['aaa', 'aa']`.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "aaa", value: "2", state: "active" },
                { key: "aa", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "order", value: "['aaa', 'aa']" }] },
          ],
        },
        {
          title: "s = 'aaa': count 2 → skip",
          body:
            "Read the count before deciding: `count['aaa'] = 2 > 1`, so `continue` - no subsequence scan is wasted on it.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "aaa", value: "2 > 1 → skip", state: "muted" },
                { key: "aa", value: "1" },
              ],
            },
          ],
        },
        {
          title: "s = 'aa': only 'aaa' is longer",
          body:
            "`count['aa'] = 1`, so it is a real candidate. Only strings with `len(t) > len(s)` can contain it: just `'aaa'`.\n\nRun the scan: `'a'` matches, `'a'` matches again → `i = 2 = len(s)`, so `'aa'` IS a subsequence of `'aaa'` and `all(not ...)` is False.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s = 'aa' (needed)",
              chars: true,
              values: ["a", "a"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "t = 'aaa'",
              chars: true,
              values: ["a", "a", "a"],
              states: { 0: "found", 1: "found", 2: "out" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "aa", op: "in", right: "aaa", result: "True", verdict: "match", verdictText: "contained → skip" },
          ],
        },
        {
          title: "Nothing left → -1",
          body:
            "Both strings were skipped, so the loop ends and the function returns `-1`: every subsequence of this list is shared by at least two strings.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "vars", items: [{ name: "returned", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "Main example: all counts 1",
          body:
            "For `['aba', 'cdc', 'eae']` every count is 1, so nothing is skipped and `order` is `['aba', 'cdc', 'eae']`.\n\nTake `s = 'aba'`. The generator only yields strings with `len(t) > len(s)` - and all three have length 3, so it yields **nothing**. An equal-length string could only contain `'aba'` if it were `'aba'` itself, and it appears once.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "aba", value: "1" },
                { key: "cdc", value: "1" },
                { key: "eae", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s", value: "'aba'" },
                { name: "longer strings", value: "none" },
              ],
            },
          ],
        },
        {
          title: "Empty check → return 3",
          body:
            "`all(...)` over zero tests is True, so this is the first unique string that no longer string contains - return `len('aba') = 3`.\n\nThe dedupe version reaches the same answer with no subsequence scan at all for this input.",
          pseudoLine: 6,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Same answer, fewer checks",
            text: "Deduplicating and restricting to strictly longer strings never changes the result - it just removes scans that cannot succeed.",
          },
          visual: [
            { kind: "vars", items: [{ name: "all(...)", value: "True (vacuous)", state: "found" }] },
            { kind: "answer", label: "return", value: "3", sub: "'aba' is unique and no longer string exists" },
          ],
        },
      ],
    },
  ],
};
