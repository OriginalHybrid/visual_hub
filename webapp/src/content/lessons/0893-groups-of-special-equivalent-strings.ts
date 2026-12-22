import type { Lesson } from "../../lib/types";

export const groupsOfSpecialEquivalentStrings: Lesson = {
  question: 893,
  statement:
    "You are given an array `words` of equal-length strings. A move swaps two characters at even indices or two characters at odd indices. Two strings are **special-equivalent** when one can become the other after any number of moves. Return the number of groups of special-equivalent strings.",
  example: {
    input: 'words = ["abcd","cdab","cbad","xyzz","zzxy","zzyx"]',
    output: "3",
    explanation: 'abcd, cdab and cbad reach each other; xyzz and zzxy form the second group; zzyx is alone.',
  },
  tags: ["Array", "Hash Table", "String", "Sorting"],
  approaches: [
    {
      id: "reachable-set",
      name: "Enumerate every reachable string",
      tagline: "Follow the definition literally: generate all strings reachable by swaps and name each group by its smallest member.",
      time: "O(n · e! · o! · m)",
      space: "O(n · e! · o! · m)",
      pseudocode: [
        "groups = set()",
        "for each word:",
        "    variants = every interleaving of even and odd permutations",
        "    key = min(variants)        # canonical name of the group",
        "    groups.add(key)",
        "return len(groups)",
      ],
      code: `from itertools import permutations

def num_special_equiv_groups(words):
    groups = set()
    for word in words:
        variants = set()
        for e in permutations(word[0::2]):
            for o in permutations(word[1::2]):
                chars = [""] * len(word)
                chars[0::2] = e
                chars[1::2] = o
                variants.add("".join(chars))
        groups.add(min(variants))
    return len(groups)`,
      steps: [
        {
          title: "A swap never changes parity",
          body:
            "Even-index swaps only shuffle characters on even indices; odd swaps only shuffle odd ones. A character can never jump between the two parities.\n\nFrom `abcd` we can therefore reach exactly every interleaving of a permutation of `ac` with a permutation of `bd`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "abcd",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              connectors: [
                { from: 0, to: 2, label: "swap", tone: "accent" },
                { from: 1, to: 3, label: "swap", tone: "mint" },
              ],
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "vars",
              items: [
                { name: "even slots", value: "a, c" },
                { name: "odd slots", value: "b, d" },
              ],
            },
          ],
        },
        {
          title: "abcd → 4 variants, min abcd",
          body:
            "`ac` has `2` orders and `bd` has `2`, so `2 × 2 = 4` reachable strings: `abcd`, `adcb`, `cbad`, `cdab`.\n\nThe smallest one, `abcd`, becomes the group's canonical name - a new group, so `groups = 1`.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "even orders × odd orders", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "hash",
              label: "variants",
              entries: [
                { key: "abcd", value: "min", state: "new" },
                { key: "adcb", value: "variant" },
                { key: "cbad", value: "variant" },
                { key: "cdab", value: "variant" },
              ],
            },
            { kind: "hash", label: "groups", entries: [{ key: "abcd", value: "group 1", state: "new" }] },
            { kind: "vars", items: [{ name: "groups", value: "1", state: "found" }] },
          ],
        },
        {
          title: "cdab and cbad → same set, still 1",
          body:
            "Both words split into the same multisets: even `{a, c}`, odd `{b, d}`. Permuting a multiset gives the same variants as before, so both have `min = abcd`.\n\nThe key is already in `groups` - no new group.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "cdab",
              chars: true,
              values: ["c", "d", "a", "b"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "array",
              label: "cbad",
              chars: true,
              values: ["c", "b", "a", "d"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "hash", label: "min(variants)", entries: [{ key: "abcd", value: "already seen", state: "found" }] },
            { kind: "vars", items: [{ name: "groups", value: "1" }] },
          ],
        },
        {
          title: "xyzz → min xyzz → group 2",
          body:
            "Even `xz`, odd `yz`: again `2 × 2 = 4` variants - `xyzz`, `xzzy`, `zyxz`, `zzxy`.\n\nThe minimum `xyzz` is new, so `groups` becomes 2.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "xyzz",
              chars: true,
              values: ["x", "y", "z", "z"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "calc", label: "even orders × odd orders", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "hash",
              label: "variants",
              entries: [
                { key: "xyzz", value: "min", state: "new" },
                { key: "xzzy", value: "variant" },
                { key: "zyxz", value: "variant" },
                { key: "zzxy", value: "variant" },
              ],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abcd", value: "group 1" },
                { key: "xyzz", value: "group 2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "groups", value: "2", state: "found" }] },
          ],
        },
        {
          title: "zzxy → one of xyzz's variants",
          body:
            "`zzxy` is literally in the previous variant set, so its own variants are the same four strings and its minimum is again `xyzz`.\n\nAlready counted - `groups` stays 2.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "zzxy",
              chars: true,
              values: ["z", "z", "x", "y"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "hash", label: "min(variants)", entries: [{ key: "xyzz", value: "already seen", state: "found" }] },
            { kind: "hash", label: "groups", entries: [{ key: "xyzz", value: "group 2", state: "found" }] },
            { kind: "vars", items: [{ name: "groups", value: "2" }] },
          ],
        },
        {
          title: "zzyx → min yxzz → group 3",
          body:
            "Even `zy`, odd `zx` - the letters are the same as in `xyzz`, but `x` and `y` sit on different parities. The variants are `zzyx`, `zxyz`, `yzzx`, `yxzz`, and the minimum is `yxzz`.\n\nNew key - `groups` becomes 3.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "zzyx",
              chars: true,
              values: ["z", "z", "y", "x"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "calc", label: "even orders × odd orders", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "hash",
              label: "variants",
              entries: [
                { key: "yxzz", value: "min", state: "new" },
                { key: "yzzx", value: "variant" },
                { key: "zxyz", value: "variant" },
                { key: "zzyx", value: "variant" },
              ],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abcd", value: "group 1" },
                { key: "xyzz", value: "group 2" },
                { key: "yxzz", value: "group 3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "groups", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3 groups",
          body:
            "Every word has been reduced to a canonical name: `{abcd, cdab, cbad}`, `{xyzz, zzxy}`, `{zzyx}` - three groups.\n\nCorrect, but the variant set can explode: a 20-letter word has `10! × 10!` variants. The next approach computes the same key directly.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "groups (final)",
              entries: [
                { key: "abcd", value: "3 words" },
                { key: "xyzz", value: "2 words" },
                { key: "yxzz", value: "1 word" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "len(groups)" },
          ],
        },
      ],
    },
    {
      id: "sorted-halves",
      name: "Sorted halves signature",
      tagline: "A word is fully described by its sorted even characters and sorted odd characters - use that pair as the group key.",
      time: "O(n · m log m)",
      space: "O(n · m)",
      pseudocode: [
        "groups = set()",
        "for each word:",
        "    even = sorted characters at even indices",
        "    odd = sorted characters at odd indices",
        "    groups.add((even, odd))",
        "return len(groups)",
      ],
      code: `def num_special_equiv_groups(words):
    groups = set()
    for word in words:
        even = "".join(sorted(word[0::2]))
        odd = "".join(sorted(word[1::2]))
        groups.add((even, odd))
    return len(groups)`,
      steps: [
        {
          title: "The two multisets are the whole story",
          body:
            "Reachable strings share the even multiset and the odd multiset - and conversely every interleaving of those multisets is reachable. So the pair `(sorted even, sorted odd)` is a complete group key.\n\nNo need to enumerate any variants: just sort each half and compare pairs.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "abcd",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
          ],
        },
        {
          title: "abcd → ('ac', 'bd') → group 1",
          body:
            "Pull out the even characters `a, c` and sort them: `ac`. Odd characters `b, d` sorted: `bd`.\n\nThe key `('ac', 'bd')` is new, so `groups = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "even indices 0, 2",
              chars: true,
              values: ["a", "c"],
            },
            {
              kind: "array",
              label: "odd indices 1, 3",
              chars: true,
              values: ["b", "d"],
            },
            { kind: "hash", label: "groups", entries: [{ key: "('ac', 'bd')", value: "group 1", state: "new" }] },
            { kind: "vars", items: [{ name: "groups", value: "1", state: "found" }] },
          ],
        },
        {
          title: "cdab → ('ac', 'bd') again → still 1",
          body:
            "Even `c, a` sorts to `ac`; odd `d, b` sorts to `bd`. Exactly the same key as `abcd`.\n\nThe set already contains it, so the count does not change.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cdab",
              chars: true,
              values: ["c", "d", "a", "b"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "array",
              label: "even sorted",
              chars: true,
              values: ["a", "c"],
            },
            {
              kind: "array",
              label: "odd sorted",
              chars: true,
              values: ["b", "d"],
            },
            { kind: "hash", label: "groups", entries: [{ key: "('ac', 'bd')", value: "group 1", state: "found" }] },
          ],
        },
        {
          title: "cbad → ('ac', 'bd') → still 1",
          body:
            "Even `c, a` → `ac`; odd `b, d` → `bd`. One more word in the first group.\n\nThree words collapsed into one key without generating a single variant.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cbad",
              chars: true,
              values: ["c", "b", "a", "d"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "array",
              label: "even sorted",
              chars: true,
              values: ["a", "c"],
            },
            {
              kind: "array",
              label: "odd sorted",
              chars: true,
              values: ["b", "d"],
            },
            { kind: "hash", label: "groups", entries: [{ key: "('ac', 'bd')", value: "group 1", state: "found" }] },
          ],
        },
        {
          title: "xyzz → ('xz', 'yz') → group 2",
          body:
            "Even `x, z` → `xz`; odd `y, z` → `yz`. A brand-new pair, so `groups` grows to 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "xyzz",
              chars: true,
              values: ["x", "y", "z", "z"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "array",
              label: "even sorted",
              chars: true,
              values: ["x", "z"],
            },
            {
              kind: "array",
              label: "odd sorted",
              chars: true,
              values: ["y", "z"],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "('ac', 'bd')", value: "group 1" },
                { key: "('xz', 'yz')", value: "group 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "zzxy → ('xz', 'yz') → still 2",
          body:
            "Even `z, x` → `xz`; odd `z, y` → `yz`. Same key as `xyzz` - they are variants of each other.\n\n`groups` stays 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "zzxy",
              chars: true,
              values: ["z", "z", "x", "y"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "array",
              label: "even sorted",
              chars: true,
              values: ["x", "z"],
            },
            {
              kind: "array",
              label: "odd sorted",
              chars: true,
              values: ["y", "z"],
            },
            { kind: "hash", label: "groups", entries: [{ key: "('xz', 'yz')", value: "group 2", state: "found" }] },
          ],
        },
        {
          title: "zzyx → ('yz', 'xz') → group 3",
          body:
            "Even `z, y` → `yz`; odd `z, x` → `xz`. The same four letters as `xyzz`, but `x` and `y` swapped parity - and parities never mix.\n\nSo this is a genuinely new key: `groups = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "zzyx",
              chars: true,
              values: ["z", "z", "y", "x"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "array",
              label: "even sorted",
              chars: true,
              values: ["y", "z"],
            },
            {
              kind: "array",
              label: "odd sorted",
              chars: true,
              values: ["x", "z"],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "('ac', 'bd')", value: "group 1" },
                { key: "('xz', 'yz')", value: "group 2" },
                { key: "('yz', 'xz')", value: "group 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Six words, three distinct signatures. Each word costs one sort of two halves - `O(m log m)` - and one set insert.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "len(groups)", value: "3", state: "found" }] },
            { kind: "answer", label: "return", value: "3", sub: "O(n · m log m) time" },
          ],
        },
      ],
    },
    {
      id: "counting-signature",
      name: "Counting signature",
      tagline: "Replace each sort with a 26-slot count vector - the multiset itself, in linear time.",
      time: "O(n · m)",
      space: "O(n · m)",
      pseudocode: [
        "groups = set()",
        "for each word:",
        "    even, odd = 26 zero counters",
        "    for i, ch in word:",
        "        bump counter for ch in even (i even) or odd (i odd)",
        "    groups.add((tuple(even), tuple(odd)))",
        "return len(groups)",
      ],
      code: `def num_special_equiv_groups(words):
    groups = set()
    for word in words:
        even, odd = [0] * 26, [0] * 26
        for i, ch in enumerate(word):
            if i % 2 == 0:
                even[ord(ch) - 97] += 1
            else:
                odd[ord(ch) - 97] += 1
        groups.add((tuple(even), tuple(odd)))
    return len(groups)`,
      steps: [
        {
          title: "A multiset is just 26 counts",
          body:
            "Sorting is only a way to canonicalize a multiset. A count vector does the same job directly: `even[ord(ch) - 97]` counts each letter on even indices, `odd` does the same for odd indices.\n\nOne pass over the word fills both vectors - `O(m)` instead of `O(m log m)`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "abcd",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "vars",
              items: [
                { name: "i = 0", value: "even['a'] += 1" },
                { name: "i = 1", value: "odd['b'] += 1" },
              ],
            },
          ],
        },
        {
          title: "abcd → even {a:1, c:1}, odd {b:1, d:1}",
          body:
            "Four letters, four counters bumped. The signature `(even, odd)` is new → `groups = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "even counts",
              entries: [{ key: "a", value: "1", state: "new" }, { key: "c", value: "1", state: "new" }],
            },
            {
              kind: "hash",
              label: "odd counts",
              entries: [{ key: "b", value: "1", state: "new" }, { key: "d", value: "1", state: "new" }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "a/c even, b/d odd", value: "group 1", state: "new" }] },
            { kind: "vars", items: [{ name: "groups", value: "1", state: "found" }] },
          ],
        },
        {
          title: "cdab and cbad → identical vectors",
          body:
            "`cdab` bumps `c, a` on even and `d, b` on odd - the same counters as `abcd`. `cbad` does exactly the same.\n\nEqual vectors → equal key → no new groups: still 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "cdab",
              chars: true,
              values: ["c", "d", "a", "b"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "array",
              label: "cbad",
              chars: true,
              values: ["c", "b", "a", "d"],
              states: { 0: "active", 2: "active", 1: "compare", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "hash",
              label: "even counts",
              entries: [{ key: "a", value: "1", state: "found" }, { key: "c", value: "1", state: "found" }],
            },
            {
              kind: "hash",
              label: "odd counts",
              entries: [{ key: "b", value: "1", state: "found" }, { key: "d", value: "1", state: "found" }],
            },
            { kind: "vars", items: [{ name: "groups", value: "1" }] },
          ],
        },
        {
          title: "xyzz → even {x:1, z:1}, odd {y:1, z:1}",
          body:
            "The letter `z` appears once on each parity, so it lands in both vectors. This combination is new → `groups = 2`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "even counts",
              entries: [{ key: "x", value: "1", state: "new" }, { key: "z", value: "1", state: "new" }],
            },
            {
              kind: "hash",
              label: "odd counts",
              entries: [{ key: "y", value: "1", state: "new" }, { key: "z", value: "1", state: "new" }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "a/c even, b/d odd", value: "group 1" },
                { key: "x/z even, y/z odd", value: "group 2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "groups", value: "2", state: "found" }] },
          ],
        },
        {
          title: "zzxy → same vectors as xyzz",
          body:
            "`zzxy` puts `z, x` on even and `z, y` on odd - exactly the two vectors we just stored.\n\nFound in the set → `groups` stays 2.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "even counts",
              entries: [{ key: "x", value: "1", state: "found" }, { key: "z", value: "1", state: "found" }],
            },
            {
              kind: "hash",
              label: "odd counts",
              entries: [{ key: "y", value: "1", state: "found" }, { key: "z", value: "1", state: "found" }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "x/z even, y/z odd", value: "group 2", state: "found" }] },
          ],
        },
        {
          title: "zzyx → even {y:1, z:1}, odd {x:1, z:1}",
          body:
            "Now `y` is counted on even and `x` on odd - the vectors differ from `xyzz` even though the letters are the same.\n\nNew signature → `groups = 3`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "even counts",
              entries: [{ key: "y", value: "1", state: "new" }, { key: "z", value: "1", state: "new" }],
            },
            {
              kind: "hash",
              label: "odd counts",
              entries: [{ key: "x", value: "1", state: "new" }, { key: "z", value: "1", state: "new" }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "a/c even, b/d odd", value: "group 1" },
                { key: "x/z even, y/z odd", value: "group 2" },
                { key: "y/z even, x/z odd", value: "group 3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "groups", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every word is processed once, character by character: `O(n · m)` time. The three distinct vector pairs are the three groups.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "len(groups)", value: "3", state: "found" }] },
            { kind: "answer", label: "return", value: "3", sub: "O(n · m) time" },
          ],
        },
      ],
    },
  ],
};
