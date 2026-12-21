import type { Lesson } from "../../lib/types";

export const groupShiftedStrings: Lesson = {
  question: 249,
  statement:
    "Given an array of strings `strings`, group the strings that belong to the same shifting sequence. A string belongs to a sequence if all of its letters can be shifted by the same amount (with `z` wrapping around to `a`) to become another string of the group. Return the groups in any order.",
  example: {
    input: 'strings = ["abc","bcd","acef","xyz","az","ba","a","z"]',
    output: '[["acef"],["a","z"],["abc","bcd","xyz"],["az","ba"]]',
    explanation:
      '"abc", "bcd" and "xyz" are all shift-equivalent, "az" and "ba" share a sequence thanks to the wrap-around, and the two single-letter words match each other trivially.',
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "compare-groups",
      name: "Compare with every group",
      tagline: "Keep a list of groups and test each word against each group's first word.",
      time: "O(n² · L)",
      space: "O(n · L)",
      pseudocode: [
        "groups = []",
        "for s in strings:",
        "    for group in groups:",
        "        if same_shift(group[0], s):",
        "            group.append(s)",
        "            break",
        "    else:",
        "        groups.append([s])",
        "return groups",
      ],
      code: `def same_shift(a, b):
    if len(a) != len(b):
        return False
    diffs = [(ord(b[i]) - ord(a[i])) % 26 for i in range(len(a))]
    return len(set(diffs)) == 1


def group_strings(strings):
    groups = []
    for s in strings:
        for group in groups:
            if same_shift(group[0], s):
                group.append(s)
                break
        else:
            groups.append([s])
    return groups`,
      steps: [
        {
          title: "Shift means one common offset",
          body:
            "Two words belong together when one can be turned into the other by moving **every** letter by the same amount, wrapping around (`z` + 1 = `a`). So for a pair we compute `(b[i] − a[i]) mod 26` at each position: they match exactly when all those differences are equal.\n\nNo dictionary yet - just a list of groups, and each new word is compared with each group's first word.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "strings",
              values: ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"],
              states: { 0: "active" },
              pointers: [{ name: "s", index: 0 }],
            },
            { kind: "hash", label: "groups", entries: [], emptyHint: "no groups yet" },
          ],
        },
        {
          title: "abc: nothing to compare",
          body:
            "The first word finds no group, so the inner loop never runs and the `else` branch of the `for` executes: `groups.append([\"abc\"])`.\n\nEvery later word is tested against `abc` first.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "strings",
              values: ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"],
              states: { 0: "visited" },
              pointers: [{ name: "s", index: 0 }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "abc", value: "abc", state: "new" }] },
          ],
        },
        {
          title: "bcd vs abc: compute diffs",
          body:
            "Compare `bcd` with the representative `abc`, position by position: `b − a = 1`, `c − b = 1`, `d − c = 1` (all taken mod 26).\n\nOnly the differences are collected here - the decision comes next.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 'group[0] = "abc"',
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "array",
              label: 's = "bcd"',
              chars: true,
              values: ["b", "c", "d"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "hash",
              label: "diffs = (b[i] − a[i]) mod 26",
              entries: [
                { key: "i = 0", value: "b − a = 1" },
                { key: "i = 1", value: "c − b = 1" },
                { key: "i = 2", value: "d − c = 1" },
              ],
            },
          ],
        },
        {
          title: "All diffs equal → join",
          body:
            "`len(set([1, 1, 1])) == 1` is `True`, so `same_shift` returns `True`: `bcd` is `abc` shifted by +1. Append it and `break` out of the group loop.\n\nThe first group is now `abc, bcd`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "strings",
              values: ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "s", index: 1 }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "abc", value: "abc, bcd", state: "found" }] },
          ],
        },
        {
          title: "acef vs abc: length mismatch",
          body:
            "A shift never changes a word's length, so `same_shift` checks lengths before doing any character math.\n\n`len(\"acef\") = 4` but `len(\"abc\") = 3` → not equal → `return False` immediately.",
          pseudoLine: 4,
          codeLine: 2,
          visual: [
            { kind: "array", label: 'group[0] = "abc"', chars: true, values: ["a", "b", "c"] },
            { kind: "array", label: 's = "acef"', chars: true, values: ["a", "c", "e", "f"] },
            {
              kind: "vars",
              label: "length check",
              items: [
                { name: "len(group[0])", value: "3" },
                { name: "len(s)", value: "4" },
                { name: "equal?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "acef: no match → new group",
          body:
            "`abc` already rejected `acef`, and there are no other groups, so the loop finishes without a `break` and the `else` runs: `groups.append([\"acef\"])`.\n\nNow there are two groups.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "strings",
              values: ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "s", index: 2 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abc", value: "abc, bcd" },
                { key: "acef", value: "acef", state: "new" },
              ],
            },
          ],
        },
        {
          title: "xyz vs abc: 23, 23, 23",
          body:
            "`xyz` has the same length as `abc`, so the diffs are computed: `x − a = 23`, `y − b = 23`, `z − c = 23` (mod 26).\n\nCompletely different letters, identical differences - that is exactly what the key captures.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 'group[0] = "abc"',
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "array",
              label: 's = "xyz"',
              chars: true,
              values: ["x", "y", "z"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "hash",
              label: "diffs",
              entries: [
                { key: "i = 0", value: "x − a = 23" },
                { key: "i = 1", value: "y − b = 23" },
                { key: "i = 2", value: "z − c = 23" },
              ],
            },
          ],
        },
        {
          title: "Equal diffs → xyz joins",
          body:
            "`len(set([23, 23, 23])) == 1` → `True`. `xyz` is `abc` shifted by 23 (or −3, same thing), so it is appended: the group becomes `abc, bcd, xyz`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "strings",
              values: ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "s", index: 3 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abc", value: "abc, bcd, xyz", state: "found" },
                { key: "acef", value: "acef" },
              ],
            },
          ],
        },
        {
          title: "az: fails both by length",
          body:
            "`az` has length 2. Against `abc` (3) and `acef` (4) the length check fails before any diff is computed, so neither group can accept it.\n\nNo match → a third group opens with `az`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "strings",
              values: ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "s", index: 4 }],
            },
            {
              kind: "vars",
              label: "length check",
              items: [
                { name: "len(az)", value: "2" },
                { name: "len(abc)", value: "3" },
                { name: "len(acef)", value: "4" },
                { name: "matched", value: "none", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abc", value: "abc, bcd, xyz" },
                { key: "acef", value: "acef" },
                { key: "az", value: "az", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ba vs az: wrap the diff",
          body:
            "`ba` and `az` have the same length, so compute the diffs: `b − a = 1`, but `a − z = −25`. Negative differences wrap by adding 26: `−25 mod 26 = 1`.\n\nBoth differences are 1 - `az` shifted by +1 is `ba`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "array", label: 'group[0] = "az"', chars: true, values: ["a", "z"], states: { 0: "active", 1: "active" } },
            { kind: "array", label: 's = "ba"', chars: true, values: ["b", "a"], states: { 0: "compare", 1: "compare" } },
            { kind: "calc", label: "a − z", left: "a", op: "−", right: "z", result: "−25" },
            { kind: "calc", label: "wrap into 0..25", left: "−25", op: "mod", right: "26", result: "1" },
            {
              kind: "hash",
              label: "diffs",
              entries: [
                { key: "i = 0", value: "b − a = 1" },
                { key: "i = 1", value: "a − z ≡ 1" },
              ],
            },
          ],
        },
        {
          title: "Diffs equal → ba joins",
          body: "`len(set([1, 1])) == 1` → `True`, so `ba` joins the `az` group: `az, ba`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "strings",
              values: ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "s", index: 5 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abc", value: "abc, bcd, xyz" },
                { key: "acef", value: "acef" },
                { key: "az", value: "az, ba", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Last words → return",
          body:
            "`a` matches no group by length → new group `[a]`. Then `z` vs `a`: both length 1, and the single diff `z − a = 25` is trivially constant → `z` joins, giving `a, z`.\n\nAll 8 words are grouped into 4 groups - return them. LeetCode accepts any group order.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "strings",
              values: ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abc", value: "abc, bcd, xyz" },
                { key: "acef", value: "acef" },
                { key: "az", value: "az, ba" },
                { key: "a", value: "a, z", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '[["abc","bcd","xyz"], ["acef"], ["az","ba"], ["a","z"]]',
              sub: "the example reorders the same groups · any order is accepted",
            },
          ],
        },
      ],
    },
    {
      id: "normalized-key",
      name: "Shift-normalized key",
      tagline: "Shift every word so its first letter becomes 'a' - the resulting string is a perfect bucket key.",
      time: "O(n · L)",
      space: "O(n · L)",
      pseudocode: [
        "groups = {}",
        "for s in strings:",
        "    base = ord(s[0])",
        "    key = \"\"",
        "    for ch in s:",
        "        key += chr(ord('a') + (ord(ch) - base) % 26)",
        "    groups.setdefault(key, []).append(s)",
        "return list(groups.values())",
      ],
      code: `def group_strings(strings):
    groups = {}
    for s in strings:
        base = ord(s[0])
        key = ""
        for ch in s:
            key += chr(ord("a") + (ord(ch) - base) % 26)
        groups.setdefault(key, []).append(s)
    return list(groups.values())`,
      steps: [
        {
          title: "Normalize each word to 'a…'",
          body:
            "Comparing words pairwise is slow because the same pairs get re-checked. Instead, give every word a canonical fingerprint: shift it so that its **first letter becomes `a`**.\n\nTwo words are shift-equivalent exactly when their fingerprints are equal - both are the same offset away from `a`. `base = ord(s[0])`, and each letter maps to `chr(ord('a') + (ord(ch) - base) % 26)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "strings",
              values: ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"],
              states: { 0: "active" },
              pointers: [{ name: "s", index: 0 }],
            },
            { kind: "hash", label: "groups", entries: [], emptyHint: "empty dictionary" },
          ],
        },
        {
          title: "abc: base a, offsets 0 1 2",
          body:
            "`base = ord('a') = 97`. Map each letter: `a`: (97 − 97) mod 26 = 0 → `a`; `b`: 1 → `b`; `c`: 2 → `c`.\n\nThe key is just the word itself: `\"abc\"`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: 's = "abc"', chars: true, values: ["a", "b", "c"], states: { 0: "active", 1: "active", 2: "active" } },
            {
              kind: "hash",
              label: "offset → key char",
              entries: [
                { key: "a", value: "0 → a" },
                { key: "b", value: "1 → b" },
                { key: "c", value: "2 → c" },
              ],
            },
            { kind: "vars", items: [{ name: "base", value: "97" }, { name: "key", value: '"abc"', state: "new" }] },
          ],
        },
        {
          title: "New key → new bucket",
          body:
            "`groups.setdefault(\"abc\", [])` finds no bucket, creates one, and appends the word: `groups = {\"abc\": [\"abc\"]}`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "strings",
              values: ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"],
              states: { 0: "visited" },
              pointers: [{ name: "s", index: 0 }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "abc", value: "abc", state: "new" }] },
          ],
        },
        {
          title: "bcd: base b, still abc",
          body:
            "`base = ord('b') = 98`. Offsets: `b − b = 0 → a`, `c − b = 1 → b`, `d − b = 2 → c`.\n\nDifferent letters, same offsets - the key is again `\"abc\"`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: 's = "bcd"', chars: true, values: ["b", "c", "d"], states: { 0: "active", 1: "active", 2: "active" } },
            {
              kind: "hash",
              label: "offset → key char",
              entries: [
                { key: "b", value: "0 → a" },
                { key: "c", value: "1 → b" },
                { key: "d", value: "2 → c" },
              ],
            },
            { kind: "vars", items: [{ name: "base", value: "98" }, { name: "key", value: '"abc"', state: "found" }] },
          ],
        },
        {
          title: "Key found → append bcd",
          body:
            "The bucket `\"abc\"` already exists, so `setdefault` returns it and `bcd` is appended: `abc, bcd`. One lookup did what the previous approach needed a comparison loop for.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "strings",
              values: ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "s", index: 1 }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "abc", value: "abc, bcd", state: "found" }] },
          ],
        },
        {
          title: "acef: key acef, new bucket",
          body:
            "Base `a` → offsets `0, 2, 4, 5` → key `\"acef\"`. Look it up: missing, so a second bucket is created for `acef`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: 's = "acef"', chars: true, values: ["a", "c", "e", "f"], states: { 0: "active", 1: "active", 2: "active", 3: "active" } },
            {
              kind: "hash",
              label: "offset → key char",
              entries: [
                { key: "a", value: "0 → a" },
                { key: "c", value: "2 → c" },
                { key: "e", value: "4 → e" },
                { key: "f", value: "5 → f" },
              ],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abc", value: "abc, bcd" },
                { key: "acef", value: "acef", state: "new" },
              ],
            },
          ],
        },
        {
          title: "xyz: base x, key abc",
          body:
            "`base = ord('x') = 120`: offsets `x − x = 0`, `y − x = 1`, `z − x = 2` → key `\"abc\"`. The bucket exists, so `xyz` is appended: `abc, bcd, xyz`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: 's = "xyz"', chars: true, values: ["x", "y", "z"], states: { 0: "active", 1: "active", 2: "active" } },
            {
              kind: "hash",
              label: "offset → key char",
              entries: [
                { key: "x", value: "0 → a" },
                { key: "y", value: "1 → b" },
                { key: "z", value: "2 → c" },
              ],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abc", value: "abc, bcd, xyz", state: "found" },
                { key: "acef", value: "acef" },
              ],
            },
          ],
        },
        {
          title: "az: offsets 0, 25",
          body:
            "Base `a`: offsets `0` and `25` → key `\"az\"`. No bucket with that key yet, so a third one is created.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: 's = "az"', chars: true, values: ["a", "z"], states: { 0: "active", 1: "active" } },
            {
              kind: "hash",
              label: "offset → key char",
              entries: [
                { key: "a", value: "0 → a" },
                { key: "z", value: "25 → z" },
              ],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abc", value: "abc, bcd, xyz" },
                { key: "acef", value: "acef" },
                { key: "az", value: "az", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ba: wrap the negative offset",
          body:
            "Base `b = 98`: `b − b = 0 → a`, but `a − b = −1`. Wrap it: `−1 mod 26 = 25` → `chr(97 + 25) = z`.\n\nThe key is `\"az\"` - exactly the bucket from the previous step.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: 's = "ba"', chars: true, values: ["b", "a"], states: { 0: "active", 1: "active" } },
            { kind: "calc", label: "a − b", left: "a", op: "−", right: "b", result: "−1" },
            { kind: "calc", label: "wrap into 0..25", left: "−1", op: "mod", right: "26", result: "25" },
            {
              kind: "hash",
              label: "offset → key char",
              entries: [
                { key: "b", value: "0 → a" },
                { key: "a", value: "25 → z" },
              ],
            },
            { kind: "vars", items: [{ name: "key", value: '"az"', state: "found" }] },
          ],
        },
        {
          title: "Key found → append ba",
          body: "Bucket `\"az\"` exists, so `ba` is appended: `az, ba`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "strings",
              values: ["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "s", index: 5 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abc", value: "abc, bcd, xyz" },
                { key: "acef", value: "acef" },
                { key: "az", value: "az, ba", state: "found" },
              ],
            },
          ],
        },
        {
          title: "a and z share key a",
          body:
            "`a` has base `a` → offset 0 → key `\"a\"`, a new bucket. `z` has base `z` → `z − z = 0` → key `\"a\"` too, so it joins: `a, z`.\n\nEvery single-letter word normalizes to `a`, which is why they all land together.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "last two words",
              items: [
                { name: "a: base", value: "97" },
                { name: "a: key", value: '"a"' },
                { name: "z: z − z", value: "0" },
                { name: "z: key", value: '"a"', state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abc", value: "abc, bcd, xyz" },
                { key: "acef", value: "acef" },
                { key: "az", value: "az, ba" },
                { key: "a", value: "a, z", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the buckets",
          body:
            "Every word was normalized once and inserted once - O(n · L) time, where L is the longest word. Four buckets hold all 8 words.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abc", value: "abc, bcd, xyz" },
                { key: "acef", value: "acef" },
                { key: "az", value: "az, ba" },
                { key: "a", value: "a, z" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '[["abc","bcd","xyz"], ["acef"], ["az","ba"], ["a","z"]]',
              sub: "O(n · L) time · O(n · L) space · any order accepted",
            },
          ],
        },
      ],
    },
  ],
};
