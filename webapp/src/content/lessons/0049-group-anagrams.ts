import type { Lesson } from "../../lib/types";

export const groupAnagrams: Lesson = {
  question: 49,
  statement:
    "Given an array of strings `strs`, group the anagrams together. Two strings are anagrams when one is a rearrangement of the other's letters. Return the groups in any order.",
  example: {
    input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
    output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
    explanation: "eat, tea and ate share the letters a, e, t; tan and nat share a, n, t; bat matches nothing else.",
  },
  tags: ["Array", "Hash Table", "String", "Sorting"],
  approaches: [
    {
      id: "compare-groups",
      name: "Compare with every group",
      tagline: "Keep a list of groups and, for each word, check it against each group's first word.",
      time: "O(n² · k log k)",
      space: "O(n · k)",
      pseudocode: [
        "groups = []",
        "for s in strs:",
        "    for group in groups:",
        "        if sorted(group[0]) == sorted(s):",
        "            group.append(s); break",
        "    else:",
        "        groups.append([s])",
        "return groups",
      ],
      code: `def group_anagrams(strs):
    groups = []
    for s in strs:
        for group in groups:
            if sorted(group[0]) == sorted(s):
                group.append(s)
                break
        else:
            groups.append([s])
    return groups`,
      steps: [
        {
          title: "Compare each word with each group",
          body:
            "Two words are anagrams exactly when their letters, sorted, are equal: `eat` and `tea` both sort to `a e t`.\n\nSo keep a list of groups. For every word, compare its sorted letters with the sorted letters of each group's first word - join the first match, otherwise open a new group. It works, but the same words get re-sorted over and over.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "strs", values: ["eat", "tea", "tan", "ate", "nat", "bat"] },
            { kind: "hash", label: "groups (key = first word)", entries: [], emptyHint: "no groups yet" },
          ],
        },
        {
          title: "eat: no groups → new group",
          body:
            "`sorted(\"eat\")` is `a e t`. The group list is empty, so the inner loop never runs and the loop's `else` branch executes: `groups.append([\"eat\"])`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "active" },
              pointers: [{ name: "s", index: 0 }],
            },
            {
              kind: "array",
              label: 'sorted("eat")',
              chars: true,
              values: ["a", "e", "t"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [{ label: "eat", items: [{ value: "eat", state: "new" }] }],
            },
          ],
        },
        {
          title: "tea: aet == aet → join",
          body:
            "`sorted(\"tea\")` is also `a e t`. Compare it with `sorted(\"eat\") = a e t`: equal, so `tea` is appended to the first group and `break` stops the search.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "s", index: 1 }],
            },
            {
              kind: "array",
              label: 'sorted("eat")',
              chars: true,
              values: ["a", "e", "t"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: 'sorted("tea")',
              chars: true,
              values: ["a", "e", "t"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [{ label: "eat", items: [{ value: "eat" }, { value: "tea", state: "found" }] }],
            },
          ],
        },
        {
          title: "tan: ant ≠ aet → new group",
          body:
            "`sorted(\"tan\")` is `a n t`. Position 1 differs (`e` vs `n`), so `tan` is not an anagram of `eat`. No other groups exist, so the `else` opens `[\"tan\"]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "s", index: 2 }],
            },
            {
              kind: "array",
              label: 'sorted("eat")',
              chars: true,
              values: ["a", "e", "t"],
              states: { 0: "found", 1: "compare", 2: "found" },
            },
            {
              kind: "array",
              label: 'sorted("tan")',
              chars: true,
              values: ["a", "n", "t"],
              states: { 0: "found", 1: "compare", 2: "found" },
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "eat", items: [{ value: "eat" }, { value: "tea" }] },
                { label: "tan", items: [{ value: "tan", state: "new" }] },
              ],
            },
          ],
        },
        {
          title: "ate: aet matches eat → join",
          body:
            "`sorted(\"ate\") = a e t` equals the first group's key, so `ate` is appended there: the group becomes `eat, tea, ate`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "s", index: 3 }],
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "eat", items: [{ value: "eat" }, { value: "tea" }, { value: "ate", state: "found" }] },
                { label: "tan", items: [{ value: "tan" }] },
              ],
            },
          ],
        },
        {
          title: "nat: ant matches tan → join",
          body:
            "`sorted(\"nat\") = a n t` matches the second group, so it becomes `tan, nat`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "s", index: 4 }],
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "eat", items: [{ value: "eat" }, { value: "tea" }, { value: "ate" }] },
                { label: "tan", items: [{ value: "tan" }, { value: "nat", state: "found" }] },
              ],
            },
          ],
        },
        {
          title: "bat: abt matches nothing → new group",
          body:
            "`sorted(\"bat\") = a b t`. Against `aet`: mismatch at index 1 (`e` vs `b`). Against `ant`: mismatch at index 1 (`n` vs `b`). Both comparisons fail, so a third group opens.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: 'sorted("bat")',
              chars: true,
              values: ["a", "b", "t"],
              states: { 0: "found", 1: "compare", 2: "found" },
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                {
                  label: "eat",
                  items: [
                    { value: "eat", state: "muted" },
                    { value: "tea", state: "muted" },
                    { value: "ate", state: "muted" },
                  ],
                },
                {
                  label: "tan",
                  items: [
                    { value: "tan", state: "muted" },
                    { value: "nat", state: "muted" },
                  ],
                },
                { label: "bat", items: [{ value: "bat", state: "new" }] },
              ],
            },
          ],
        },
        {
          title: "Return the groups",
          body:
            "Three groups, exactly the anagram classes. LeetCode accepts any group order - only the grouping matters.\n\nThe nested scan is the cost: every word is compared (and re-sorted) against up to n group leaders, hence O(n² · k log k).",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "eat", items: [{ value: "eat" }, { value: "tea" }, { value: "ate" }] },
                { label: "tan", items: [{ value: "tan" }, { value: "nat" }] },
                { label: "bat", items: [{ value: "bat" }] },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '[["eat","tea","ate"], ["tan","nat"], ["bat"]]',
              sub: "O(n² · k log k) time · O(n · k) space",
            },
          ],
        },
      ],
    },
    {
      id: "sorted-key",
      name: "Sorted word as the key",
      tagline: "One dictionary: every anagram sorts to the same string, so the sorted word is a perfect bucket key.",
      time: "O(n · k log k)",
      space: "O(n · k)",
      pseudocode: [
        "groups = {}",
        "for s in strs:",
        "    key = \"\".join(sorted(s))",
        "    if key not in groups:",
        "        groups[key] = []",
        "    groups[key].append(s)",
        "return list(groups.values())",
      ],
      code: `def group_anagrams(strs):
    groups = {}
    for s in strs:
        key = "".join(sorted(s))
        if key not in groups:
            groups[key] = []
        groups[key].append(s)
    return list(groups.values())`,
      steps: [
        {
          title: "Use the sorted word as a key",
          body:
            "Instead of comparing against every group, turn each word into a canonical key once: its letters sorted. Every anagram of a word produces the same key, and no non-anagram does.\n\nThen a dictionary key → list of words does all the grouping: one lookup per word.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "strs", values: ["eat", "tea", "tan", "ate", "nat", "bat"] },
            { kind: "hash", label: "groups (key = sorted word)", entries: [], emptyHint: "empty dictionary" },
          ],
        },
        {
          title: 'eat → key "aet"',
          body:
            "Sort `e a t` → `a e t`, join → `\"aet\"`. Look it up in `groups`: not present yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 's = "eat"',
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "array",
              label: "sorted(s)",
              chars: true,
              values: ["a", "e", "t"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "key", value: '"aet"' }] },
            { kind: "hash", label: "groups", entries: [], emptyHint: '"aet" not found' },
          ],
        },
        {
          title: "New key → create the bucket",
          body:
            "`\"aet\" not in groups`, so create an empty list for it and append the word: `groups[\"aet\"] = [\"eat\"]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited" },
              pointers: [{ name: "s", index: 0 }],
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [{ label: "aet", items: [{ value: "eat", state: "new" }] }],
            },
          ],
        },
        {
          title: 'tea → "aet" already exists',
          body:
            "`tea` sorts to the same `aet`. The `if` is false, so the existing bucket is reused: `groups[\"aet\"].append(\"tea\")` → `eat, tea`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "s", index: 1 }],
            },
            {
              kind: "array",
              label: 'sorted("tea")',
              chars: true,
              values: ["a", "e", "t"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [{ label: "aet", items: [{ value: "eat" }, { value: "tea", state: "found" }] }],
            },
          ],
        },
        {
          title: 'tan → new key "ant"',
          body:
            "`tan` sorts to `ant` - a different key. Create `groups[\"ant\"] = []` and append `tan`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "s", index: 2 }],
            },
            {
              kind: "array",
              label: 'sorted("tan")',
              chars: true,
              values: ["a", "n", "t"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "aet", items: [{ value: "eat" }, { value: "tea" }] },
                { label: "ant", items: [{ value: "tan", state: "new" }] },
              ],
            },
          ],
        },
        {
          title: 'ate → "aet" again',
          body:
            "`ate` sorts to `aet`, so it lands in the first bucket: `eat, tea, ate`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "s", index: 3 }],
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "aet", items: [{ value: "eat" }, { value: "tea" }, { value: "ate", state: "found" }] },
                { label: "ant", items: [{ value: "tan" }] },
              ],
            },
          ],
        },
        {
          title: 'nat → "ant" again',
          body: "`nat` sorts to `ant`, so the second bucket becomes `tan, nat`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "s", index: 4 }],
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "aet", items: [{ value: "eat" }, { value: "tea" }, { value: "ate" }] },
                { label: "ant", items: [{ value: "tan" }, { value: "nat", state: "found" }] },
              ],
            },
          ],
        },
        {
          title: 'bat → new key "abt"',
          body: "`bat` sorts to `abt` - no bucket yet, so a third one is created.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "s", index: 5 }],
            },
            {
              kind: "array",
              label: 'sorted("bat")',
              chars: true,
              values: ["a", "b", "t"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "aet", items: [{ value: "eat" }, { value: "tea" }, { value: "ate" }] },
                { label: "ant", items: [{ value: "tan" }, { value: "nat" }] },
                { label: "abt", items: [{ value: "bat", state: "new" }] },
              ],
            },
          ],
        },
        {
          title: "Return the bucket values",
          body:
            "One pass over the words, one sort and one lookup each: O(n · k log k) time. The next approach removes the sort.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "aet", items: [{ value: "eat" }, { value: "tea" }, { value: "ate" }] },
                { label: "ant", items: [{ value: "tan" }, { value: "nat" }] },
                { label: "abt", items: [{ value: "bat" }] },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '[["eat","tea","ate"], ["tan","nat"], ["bat"]]',
              sub: "O(n · k log k) time · O(n · k) space",
            },
          ],
        },
      ],
    },
    {
      id: "count-key",
      name: "Letter-count key",
      tagline: "Fingerprint each word by counting its letters - order disappears, and no sorting is needed.",
      time: "O(n · k)",
      space: "O(n · k)",
      pseudocode: [
        "groups = {}",
        "for s in strs:",
        "    count = [0] * 26",
        "    for ch in s:",
        "        count[ord(ch) - ord('a')] += 1",
        "    key = tuple(count)",
        "    groups.setdefault(key, []).append(s)",
        "return list(groups.values())",
      ],
      code: `def group_anagrams(strs):
    groups = {}
    for s in strs:
        count = [0] * 26
        for ch in s:
            count[ord(ch) - ord("a")] += 1
        key = tuple(count)
        groups.setdefault(key, []).append(s)
    return list(groups.values())`,
      steps: [
        {
          title: "Fingerprint by counting letters",
          body:
            "Sorting costs O(k log k) per word. Counting costs O(k): walk the word once and increment one counter per letter. Two anagrams have identical counts, and counts cannot see order - so the tuple of 26 counters is a perfect key.\n\nOnly the non-zero letters are shown; every other counter stays 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: 's = "eat"', chars: true, values: ["e", "a", "t"] },
            { kind: "hash", label: "count (26 slots)", entries: [], emptyHint: "all zero" },
          ],
        },
        {
          title: "Count the letters of eat",
          body:
            "`e` → slot 4, `a` → slot 0, `t` → slot 19 (the slot is `ord(ch) - ord('a')`). Each of the three counters becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: 's = "eat"',
              chars: true,
              values: ["e", "a", "t"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "e", value: "1", state: "new" },
                { key: "t", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Key a1 e1 t1 → new bucket",
          body:
            "`key = tuple(count)` is `(1,0,0,0,1,0,…,1,…)` - written compactly as `a1 e1 t1`. `setdefault` finds no bucket, creates one, and appends `eat`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "key (compact)", value: "a1 e1 t1" }] },
            {
              kind: "buckets",
              label: "groups",
              buckets: [{ label: "a1 e1 t1", items: [{ value: "eat", state: "new" }] }],
            },
          ],
        },
        {
          title: "tea: same counts → same bucket",
          body:
            "`tea` counts `a1 e1 t1` too, so the tuple is identical - `setdefault` returns the existing list and `tea` is appended. No sorting, no comparison with other words.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "s", index: 1 }],
            },
            {
              kind: "hash",
              label: "count for tea",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "e", value: "1", state: "found" },
                { key: "t", value: "1", state: "found" },
              ],
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [{ label: "a1 e1 t1", items: [{ value: "eat" }, { value: "tea", state: "found" }] }],
            },
          ],
        },
        {
          title: "tan: one n instead of e → new key",
          body:
            "Counts for `tan`: `a1 n1 t1`. A different tuple, so `setdefault` creates a second bucket.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "s", index: 2 }],
            },
            {
              kind: "hash",
              label: "count for tan",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "n", value: "1", state: "new" },
                { key: "t", value: "1", state: "new" },
              ],
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "a1 e1 t1", items: [{ value: "eat" }, { value: "tea" }] },
                { label: "a1 n1 t1", items: [{ value: "tan", state: "new" }] },
              ],
            },
          ],
        },
        {
          title: "ate: a1 e1 t1 again",
          body: "`ate` has the same counts as `eat` and `tea`, so it joins their bucket: `eat, tea, ate`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "s", index: 3 }],
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "a1 e1 t1", items: [{ value: "eat" }, { value: "tea" }, { value: "ate", state: "found" }] },
                { label: "a1 n1 t1", items: [{ value: "tan" }] },
              ],
            },
          ],
        },
        {
          title: "nat: a1 n1 t1 again",
          body: "`nat` matches `tan`'s counts, so the second bucket becomes `tan, nat`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "s", index: 4 }],
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "a1 e1 t1", items: [{ value: "eat" }, { value: "tea" }, { value: "ate" }] },
                { label: "a1 n1 t1", items: [{ value: "tan" }, { value: "nat", state: "found" }] },
              ],
            },
          ],
        },
        {
          title: "bat: a1 b1 t1 → new bucket",
          body: "`bat` counts `a1 b1 t1` - a b instead of e or n - so a third bucket opens.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["eat", "tea", "tan", "ate", "nat", "bat"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "s", index: 5 }],
            },
            {
              kind: "hash",
              label: "count for bat",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "b", value: "1", state: "new" },
                { key: "t", value: "1", state: "new" },
              ],
            },
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "a1 e1 t1", items: [{ value: "eat" }, { value: "tea" }, { value: "ate" }] },
                { label: "a1 n1 t1", items: [{ value: "tan" }, { value: "nat" }] },
                { label: "a1 b1 t1", items: [{ value: "bat", state: "new" }] },
              ],
            },
          ],
        },
        {
          title: "Return the buckets",
          body:
            "Counting is linear in the word length, so the whole pass is O(n · k) - optimal for a fixed 26-letter alphabet. Any group order is accepted.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "buckets",
              label: "groups",
              buckets: [
                { label: "a1 e1 t1", items: [{ value: "eat" }, { value: "tea" }, { value: "ate" }] },
                { label: "a1 n1 t1", items: [{ value: "tan" }, { value: "nat" }] },
                { label: "a1 b1 t1", items: [{ value: "bat" }] },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '[["eat","tea","ate"], ["tan","nat"], ["bat"]]',
              sub: "O(n · k) time · O(n · k) space",
            },
          ],
        },
      ],
    },
  ],
};
