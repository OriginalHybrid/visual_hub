import type { Lesson } from "../../lib/types";

export const validAnagram: Lesson = {
  question: 242,
  statement:
    "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise. An anagram uses every original letter exactly once, just in a different order.",
  example: {
    input: 's = "anagram", t = "nagaram"',
    output: "true",
    explanation: "Both strings contain a: 3, n: 1, g: 1, r: 1, m: 1 - only the order differs.",
  },
  tags: ["Hash Table", "String", "Sorting"],
  approaches: [
    {
      id: "sort-compare",
      name: "Sort both strings",
      tagline: "Anagrams are the same letters shuffled - sorting removes the shuffle, so compare the sorted strings.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "def is_anagram(s, t):",
        "    if len(s) != len(t):",
        "        return False",
        "    return sorted(s) == sorted(t)",
      ],
      code: `def is_anagram(s, t):
    if len(s) != len(t):
        return False
    return sorted(s) == sorted(t)`,
      steps: [
        {
          title: "Same letters, different order",
          body:
            "`\"anagram\"` and `\"nagaram\"` use exactly the same letters - only their order differs. If we **sort** both strings, the order difference disappears and an anagram pair must become identical.\n\nSo the plan is: reject different lengths, sort both, compare.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "n", "a", "g", "r", "a", "m"] },
            { kind: "array", label: "t", chars: true, values: ["n", "a", "g", "a", "r", "a", "m"] },
          ],
        },
        {
          title: "Lengths must match: 7 = 7",
          body:
            "A cheap rejection before any sorting: strings of different lengths can never be anagrams. `len(s) = 7` and `len(t) = 7`, so this pair survives the check.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(s)", value: "7" },
                { name: "len(t)", value: "7" },
                { name: "different?", value: "no → continue", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sort s → a a a g m n r",
          body:
            "Sorting `\"anagram\"` groups equal letters: three `a`, then `g`, `m`, `n`, `r`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "n", "a", "g", "r", "a", "m"], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted" } },
            { kind: "array", label: "sorted(s)", chars: true, values: ["a", "a", "a", "g", "m", "n", "r"], caption: "same letters, grouped" },
          ],
        },
        {
          title: "Sort t → a a a g m n r",
          body:
            "`\"nagaram\"` is a different order of the same letters, so it sorts to exactly the same sequence.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "array", label: "t", chars: true, values: ["n", "a", "g", "a", "r", "a", "m"], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted" } },
            { kind: "array", label: "sorted(t)", chars: true, values: ["a", "a", "a", "g", "m", "n", "r"], caption: "same letters, grouped" },
          ],
        },
        {
          title: "Compare position by position",
          body:
            "Every position matches: a = a, a = a, a = a, g = g, m = m, n = n, r = r. All 7 of 7 pairs are equal, so `sorted(s) == sorted(t)` is `True`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "array", label: "sorted(s)", chars: true, values: ["a", "a", "a", "g", "m", "n", "r"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" } },
            { kind: "array", label: "sorted(t)", chars: true, values: ["a", "a", "a", "g", "m", "n", "r"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" } },
            { kind: "vars", items: [{ name: "equal positions", value: "7 / 7" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "`\"nagaram\"` is an anagram of `\"anagram\"`.\n\nSorting costs O(n log n) - acceptable, but the next approach counts instead and gets O(n).",
          pseudoLine: 4,
          codeLine: 4,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "both strings sort to aaagmnr" }],
        },
      ],
    },
    {
      id: "counter",
      name: "Counter equality",
      tagline: "Count each string into a dictionary and compare the dictionaries - the shortest O(n) solution in Python.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: ["count_s = Counter(s)", "count_t = Counter(t)", "return count_s == count_t"],
      code: `from collections import Counter
def is_anagram(s, t):
    count_s = Counter(s)
    count_t = Counter(t)
    return count_s == count_t`,
      steps: [
        {
          title: "Counter reads s once",
          body:
            "`Counter` is a dictionary that counts as it reads: one pass over `s` builds `{letter: how many times}`.\n\nAfter the first three characters `\"ana\"` it holds `a: 2, n: 1` - and it keeps going.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "n", "a", "g", "r", "a", "m"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count_s so far",
              entries: [
                { key: "a", value: "2" },
                { key: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "count_s is complete",
          body:
            "The full pass over `\"anagram\"` counts every letter: `a` appears 3 times, while `g`, `m`, `n`, `r` appear once each. Total 7 letters.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "n", "a", "g", "r", "a", "m"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" } },
            {
              kind: "hash",
              label: "count_s",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "g", value: "1" },
                { key: "m", value: "1" },
                { key: "n", value: "1" },
                { key: "r", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Count t the same way",
          body:
            "`\"nagaram\"` has a different order but the same letters, so its Counter ends up with the same keys and counts.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "t", chars: true, values: ["n", "a", "g", "a", "r", "a", "m"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" } },
            {
              kind: "hash",
              label: "count_t",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "g", value: "1" },
                { key: "m", value: "1" },
                { key: "n", value: "1" },
                { key: "r", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compare the two Counters",
          body:
            "Two Counters are equal when every key holds the same count: `a: 3 = 3`, `g: 1 = 1`, `m: 1 = 1`, `n: 1 = 1`, `r: 1 = 1`. All five match.\n\nLength differences are caught for free: an extra letter would be an extra key or a larger count.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "count_s == count_t",
              entries: [
                { key: "a", value: "3 = 3", state: "found" },
                { key: "g", value: "1 = 1", state: "found" },
                { key: "m", value: "1 = 1", state: "found" },
                { key: "n", value: "1 = 1", state: "found" },
                { key: "r", value: "1 = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body: "The dictionaries are equal, so `\"nagaram\"` is an anagram of `\"anagram\"`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "both Counters are {a: 3, g: 1, m: 1, n: 1, r: 1}" }],
        },
      ],
    },
    {
      id: "count-array",
      name: "Count array, one pass each",
      tagline: "Add every letter of s, subtract every letter of t, and fail the moment a count goes negative.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def is_anagram(s, t):",
        "    if len(s) != len(t):",
        "        return False",
        "    count = [0] * 26",
        "    for ch in s:",
        "        count[ord(ch) - ord(\"a\")] += 1",
        "    for ch in t:",
        "        count[ord(ch) - ord(\"a\")] -= 1",
        "        if count[ord(ch) - ord(\"a\")] < 0:",
        "            return False",
        "    return True",
      ],
      code: `def is_anagram(s, t):
    if len(s) != len(t):
        return False
    count = [0] * 26
    for ch in s:
        count[ord(ch) - ord("a")] += 1
    for ch in t:
        i = ord(ch) - ord("a")
        count[i] -= 1
        if count[i] < 0:
            return False
    return True`,
      steps: [
        {
          title: "Lengths first: 7 = 7",
          body:
            "The guard from the sorting approach still applies: different lengths can never match. `7 = 7`, so continue.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(s)", value: "7" },
                { name: "len(t)", value: "7" },
                { name: "different?", value: "no → continue", state: "found" },
              ],
            },
          ],
        },
        {
          title: "26 zero buckets",
          body:
            "One bucket per lowercase letter, indexed by `ord(ch) - ord(\"a\")` - so `a` is 0, `b` is 1, ... `z` is 25. No dictionary needed: the alphabet size is fixed at 26.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [{ kind: "hash", label: "count", entries: [], emptyHint: "count[a..z] = 0 - all 26 buckets empty" }],
        },
        {
          title: "Add every letter of s",
          body:
            "Walk `s` and increment the matching bucket: `a` three times, and `g`, `m`, `n`, `r` once each.\n\nThe buckets now say how many of each letter `t` is allowed to use.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "n", "a", "g", "r", "a", "m"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" } },
            {
              kind: "hash",
              label: "count (non-zero)",
              entries: [
                { key: "a", value: "3", state: "new" },
                { key: "g", value: "1" },
                { key: "m", value: "1" },
                { key: "n", value: "1" },
                { key: "r", value: "1" },
              ],
            },
          ],
        },
        {
          title: "t[0] = 'n': 1 − 1 = 0",
          body:
            "Now walk `t` and decrement. Take one `n` away: `1 - 1 = 0`. Only then check the result: 0 is not negative, so `t` has not used more `n` than `s` provided - keep going.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "t", chars: true, values: ["n", "a", "g", "a", "r", "a", "m"], states: { 0: "active" }, pointers: [{ name: "ch", index: 0 }] },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "0 ≥ 0 → continue" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "3" },
                { key: "g", value: "1" },
                { key: "m", value: "1" },
                { key: "n", value: "0", state: "active" },
                { key: "r", value: "1" },
              ],
            },
          ],
        },
        {
          title: "t[1] = 'a': 3 − 1 = 2",
          body:
            "One `a` used: `3 - 1 = 2`. The check `2 < 0` is false, so still fine - there are two more `a` available for the rest of `t`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "t", chars: true, values: ["n", "a", "g", "a", "r", "a", "m"], states: { 0: "visited", 1: "active" }, pointers: [{ name: "ch", index: 1 }] },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdictText: "2 ≥ 0 → continue" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "2", state: "active" },
                { key: "g", value: "1" },
                { key: "m", value: "1" },
                { key: "n", value: "0" },
                { key: "r", value: "1" },
              ],
            },
          ],
        },
        {
          title: "t[2] = 'g': 1 − 1 = 0",
          body: "One `g` used: `1 - 1 = 0`. The check `0 < 0` is false - continue.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "t", chars: true, values: ["n", "a", "g", "a", "r", "a", "m"], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "ch", index: 2 }] },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "0 ≥ 0 → continue" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "2" },
                { key: "g", value: "0", state: "active" },
                { key: "m", value: "1" },
                { key: "n", value: "0" },
                { key: "r", value: "1" },
              ],
            },
          ],
        },
        {
          title: "t[3] = 'a': 2 − 1 = 1",
          body: "The second `a`: `2 - 1 = 1`. Still not negative - one `a` left.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "t", chars: true, values: ["n", "a", "g", "a", "r", "a", "m"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" }, pointers: [{ name: "ch", index: 3 }] },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "1 ≥ 0 → continue" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1", state: "active" },
                { key: "g", value: "0" },
                { key: "m", value: "1" },
                { key: "n", value: "0" },
                { key: "r", value: "1" },
              ],
            },
          ],
        },
        {
          title: "The last three letters drain",
          body:
            "`r`, `a`, `m` each go from 1 to 0: three more `1 - 1 = 0` checks, none negative. Every bucket ends at zero, which means `t` used each letter exactly as often as `s` supplied it.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "t", chars: true, values: ["n", "a", "g", "a", "r", "a", "m"], states: { 4: "active", 5: "active", 6: "active" }, window: { from: 4, to: 6 } },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "r: 0 ≥ 0" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "a: 0 ≥ 0" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "m: 0 ≥ 0" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "0", state: "found" },
                { key: "g", value: "0", state: "found" },
                { key: "m", value: "0", state: "found" },
                { key: "n", value: "0", state: "found" },
                { key: "r", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "No negative bucket → True",
          body:
            "The loop finished without ever returning `False`, so `t` is an anagram of `s`.\n\nIf `t` had one extra `a`, that last decrement would take `a` from 0 to -1 and the early exit would fire immediately - the check happens right after each subtraction, before any more letters are read.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "O(n) time · O(1) space (26 buckets)" }],
        },
      ],
    },
  ],
};
