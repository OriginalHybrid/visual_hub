import type { Lesson } from "../../lib/types";

export const peopleWhoseListIsNotSubset: Lesson = {
  question: 1452,
  statement:
    "Given `favoriteCompanies`, where `favoriteCompanies[i]` is the list of companies liked by person `i`, return the indices of every person whose list is **not** a subset of any other person's list. Return the indices in increasing order.",
  example: {
    input:
      'favoriteCompanies = [["leetcode","google","facebook"],["google","microsoft"],["google","facebook"],["google"],["amazon"]]',
    output: "[0, 1, 4]",
    explanation:
      "Person 2's list sits inside person 0's list, and person 3's list sits inside person 0's too - so only persons 0, 1 and 4 are kept.",
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "nested-scan",
      name: "Nested scan",
      tagline: "For each person, check every other person with plain list membership.",
      time: "O(n² · k²)",
      space: "O(1)",
      pseudocode: [
        "res = []",
        "for i in range(n):",
        "    subset = False",
        "    for j in range(n):",
        "        if i != j and all(c in fav[j] for c in fav[i]):",
        "            subset = True; break",
        "    if not subset: res.append(i)",
        "return res",
      ],
      code: `def people_indexes(favorite_companies):
    n = len(favorite_companies)
    res = []
    for i in range(n):
        subset = False
        for j in range(n):
            if i == j:
                continue
            if all(c in favorite_companies[j] for c in favorite_companies[i]):
                subset = True
                break
        if not subset:
            res.append(i)
    return res`,
      steps: [
        {
          title: "Person 0, check everyone else",
          body:
            "A person is kept when **no other** list contains all of their companies. Start with `i = 0` and an empty result.\n\nThe hash lists each person's companies - row 0 is the list currently being tested.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "favoriteCompanies",
              entries: [
                { key: "person 0", value: "leetcode, google, facebook", state: "active" },
                { key: "person 1", value: "google, microsoft" },
                { key: "person 2", value: "google, facebook" },
                { key: "person 3", value: "google" },
                { key: "person 4", value: "amazon" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "subset", value: "False" },
                { name: "res", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "j = 0 is i itself",
          body:
            "`j` walks over every person, including `i`. When `i == j` the code hits `continue` - a list is never tested against itself.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "favoriteCompanies",
              entries: [
                { key: "person 0", value: "leetcode, google, facebook", state: "active" },
                { key: "person 1", value: "google, microsoft" },
                { key: "person 2", value: "google, facebook" },
                { key: "person 3", value: "google" },
                { key: "person 4", value: "amazon" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "0" },
                { name: "i == j", value: "True → skip" },
              ],
            },
          ],
        },
        {
          title: "j = 1: leetcode is missing",
          body:
            "Person 1 likes `[google, microsoft]`. `all(c in fav[1] for c in fav[0])` checks person 0's companies one by one: `leetcode` is not there → `False` immediately, so `google` and `facebook` are never checked.\n\nNo superset yet - `j` moves on.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "favoriteCompanies",
              entries: [
                { key: "person 0", value: "leetcode, google, facebook", state: "active" },
                { key: "person 1", value: "google, microsoft", state: "active" },
                { key: "person 2", value: "google, facebook" },
                { key: "person 3", value: "google" },
                { key: "person 4", value: "amazon" },
              ],
            },
            {
              kind: "array",
              label: "person 0's companies",
              values: ["leetcode", "google", "facebook"],
              states: { 0: "out", 1: "muted", 2: "muted" },
              caption: "leetcode is not in [google, microsoft] → stop",
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "1" },
                { name: "all(...)", value: "False" },
              ],
            },
          ],
        },
        {
          title: "j = 2: same first miss",
          body:
            "Person 2 likes `[google, facebook]`. Again `leetcode` is absent → `False`. Only person 0 has `leetcode`, so `j = 3` and `j = 4` fail on it too.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "favoriteCompanies",
              entries: [
                { key: "person 0", value: "leetcode, google, facebook", state: "active" },
                { key: "person 1", value: "google, microsoft", state: "muted" },
                { key: "person 2", value: "google, facebook", state: "active" },
                { key: "person 3", value: "google" },
                { key: "person 4", value: "amazon" },
              ],
            },
            {
              kind: "array",
              label: "person 0's companies",
              values: ["leetcode", "google", "facebook"],
              states: { 0: "out", 1: "muted", 2: "muted" },
              caption: "leetcode is not in [google, facebook] either",
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "2" },
                { name: "all(...)", value: "False" },
              ],
            },
          ],
        },
        {
          title: "No superset → keep person 0",
          body:
            "The inner loop finished without setting `subset`, so `if not subset` fires and 0 is appended: `res = [0]`.",
          pseudoLine: 7,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Why membership is slow",
            text: "`c in favorite_companies[j]` scans a list of up to k companies, and it runs for every company of every pair - O(n² · k²) in the worst case.",
          },
          visual: [
            {
              kind: "hash",
              label: "favoriteCompanies",
              entries: [
                { key: "person 0", value: "leetcode, google, facebook", state: "found" },
                { key: "person 1", value: "google, microsoft", state: "muted" },
                { key: "person 2", value: "google, facebook", state: "muted" },
                { key: "person 3", value: "google", state: "muted" },
                { key: "person 4", value: "amazon", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "subset", value: "False" },
                { name: "res", value: "[0]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: microsoft is missing",
          body:
            "Person 1 likes `[google, microsoft]`. Against person 0, `google` is found but `microsoft` is not → `False`.\n\nFor persons 2 and 3 `microsoft` is missing too, and person 4 lacks `google` as well - person 1 has no superset either.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "favoriteCompanies",
              entries: [
                { key: "person 0", value: "leetcode, google, facebook", state: "active" },
                { key: "person 1", value: "google, microsoft", state: "active" },
                { key: "person 2", value: "google, facebook" },
                { key: "person 3", value: "google" },
                { key: "person 4", value: "amazon" },
              ],
            },
            {
              kind: "array",
              label: "person 1's companies",
              values: ["google", "microsoft"],
              states: { 0: "found", 1: "out" },
              caption: "vs person 0 = [leetcode, google, facebook]",
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0" },
                { name: "all(...)", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Keep person 1 too",
          body: "The inner loop is exhausted again → append: `res = [0, 1]`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "favoriteCompanies",
              entries: [
                { key: "person 0", value: "leetcode, google, facebook", state: "muted" },
                { key: "person 1", value: "google, microsoft", state: "found" },
                { key: "person 2", value: "google, facebook", state: "muted" },
                { key: "person 3", value: "google", state: "muted" },
                { key: "person 4", value: "amazon", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "res", value: "[0, 1]", state: "new" }],
            },
          ],
        },
        {
          title: "i = 2: person 0 contains it",
          body:
            "`{google, facebook}` - both companies are in person 0's list, so `all(...)` is `True`: `subset = True` and the loop breaks. Person 2 is dropped.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "favoriteCompanies",
              entries: [
                { key: "person 0", value: "leetcode, google, facebook", state: "found" },
                { key: "person 1", value: "google, microsoft", state: "muted" },
                { key: "person 2", value: "google, facebook", state: "active" },
                { key: "person 3", value: "google", state: "muted" },
                { key: "person 4", value: "amazon", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "person 2's companies",
              values: ["google", "facebook"],
              states: { 0: "found", 1: "found" },
              caption: "both are in person 0's list",
            },
            {
              kind: "vars",
              items: [{ name: "subset", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "i = 3: google alone",
          body:
            "Person 3 likes only `google`, which person 0 also has → `subset = True`. Dropped, same as person 2.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "favoriteCompanies",
              entries: [
                { key: "person 0", value: "leetcode, google, facebook", state: "found" },
                { key: "person 1", value: "google, microsoft", state: "muted" },
                { key: "person 2", value: "google, facebook", state: "muted" },
                { key: "person 3", value: "google", state: "active" },
                { key: "person 4", value: "amazon", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "person 3's companies",
              values: ["google"],
              states: { 0: "found" },
              caption: "google is in person 0's list",
            },
            {
              kind: "vars",
              items: [{ name: "subset", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "i = 4: amazon is unique",
          body:
            "No other list contains `amazon`, so every test fails and 4 is appended: `res = [0, 1, 4]`.\n\nSince `i` grew from 0 to 4, the result is already in increasing order.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "favoriteCompanies",
              entries: [
                { key: "person 0", value: "leetcode, google, facebook", state: "muted" },
                { key: "person 1", value: "google, microsoft", state: "muted" },
                { key: "person 2", value: "google, facebook", state: "muted" },
                { key: "person 3", value: "google", state: "muted" },
                { key: "person 4", value: "amazon", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[0, 1, 4]", sub: "only these three lists are maximal" },
          ],
        },
      ],
    },
    {
      id: "sets-length-filter",
      name: "Sets + length filter",
      tagline: "Turn each list into a set, and only compare with lists that are at least as long.",
      time: "O(n² · k)",
      space: "O(n · k)",
      pseudocode: [
        "sets = [set(c) for c in fav]",
        "res = []",
        "for i, s in enumerate(sets):",
        "    subset = False",
        "    for j, t in enumerate(sets):",
        "        if i != j and len(s) <= len(t) and s <= t:",
        "            subset = True; break",
        "    if not subset: res.append(i)",
        "return res",
      ],
      code: `def people_indexes(favorite_companies):
    sets = [set(c) for c in favorite_companies]
    res = []
    for i, s in enumerate(sets):
        subset = False
        for j, t in enumerate(sets):
            if i != j and len(s) <= len(t) and s <= t:
                subset = True
                break
        if not subset:
            res.append(i)
    return res`,
      steps: [
        {
          title: "Every list becomes a set",
          body:
            "A set answers “is this company in the list?” in O(1) instead of scanning, and the operator `s <= t` tests the whole subset relation in one call.\n\nThe set sizes are `3, 2, 2, 1, 1` - the length filter is going to lean on them.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "active" },
                { key: "person 1", value: "{google, microsoft}" },
                { key: "person 2", value: "{google, facebook}" },
                { key: "person 3", value: "{google}" },
                { key: "person 4", value: "{amazon}" },
              ],
            },
            { kind: "array", label: "set sizes", values: [3, 2, 2, 1, 1] },
          ],
        },
        {
          title: "i = 0: filter out every j",
          body:
            "`s` has 3 companies. The check `len(s) <= len(t)` is only true for person 0 itself, and `i != j` rejects that one.\n\nSo no subset test ever runs for person 0.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why the length filter is safe",
            text: "A set can only be a subset of a set that is at least as large - so shorter lists are skipped without any comparison.",
          },
          visual: [
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "active" },
                { key: "person 1", value: "{google, microsoft}", state: "muted" },
                { key: "person 2", value: "{google, facebook}", state: "muted" },
                { key: "person 3", value: "{google}", state: "muted" },
                { key: "person 4", value: "{amazon}", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "set sizes",
              values: [3, 2, 2, 1, 1],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              caption: "no other set is ≥ 3 long",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "len(s)", value: "3" },
                { name: "candidates", value: "none" },
              ],
            },
          ],
        },
        {
          title: "No superset → keep 0",
          body: "`subset` stayed `False`, so 0 is appended to the result.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "found" },
                { key: "person 1", value: "{google, microsoft}", state: "muted" },
                { key: "person 2", value: "{google, facebook}", state: "muted" },
                { key: "person 3", value: "{google}", state: "muted" },
                { key: "person 4", value: "{amazon}", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "res", value: "[0]", state: "new" }] },
          ],
        },
        {
          title: "i = 1: test person 0",
          body:
            "`s = {google, microsoft}` has size 2 and person 0's set has size 3 - long enough, so `s <= t` actually runs.\n\n`google` is in `t` but `microsoft` is not → `False`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "active" },
                { key: "person 1", value: "{google, microsoft}", state: "active" },
                { key: "person 2", value: "{google, facebook}", state: "muted" },
                { key: "person 3", value: "{google}", state: "muted" },
                { key: "person 4", value: "{amazon}", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "s = person 1's set",
              values: ["google", "microsoft"],
              states: { 0: "found", 1: "out" },
              caption: "microsoft is not in person 0's set",
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0" },
                { name: "len(s) ≤ len(t)", value: "2 ≤ 3 → True" },
                { name: "s ≤ t", value: "False" },
              ],
            },
          ],
        },
        {
          title: "j = 2: same length, still no",
          body:
            "Person 2's set `{google, facebook}` also has size 2, so the length filter lets it through - but `microsoft` is missing here too → `False`.\n\nThe remaining sets are shorter, so they are skipped.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "muted" },
                { key: "person 1", value: "{google, microsoft}", state: "active" },
                { key: "person 2", value: "{google, facebook}", state: "active" },
                { key: "person 3", value: "{google}", state: "muted" },
                { key: "person 4", value: "{amazon}", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "s = person 1's set",
              values: ["google", "microsoft"],
              states: { 0: "found", 1: "out" },
              caption: "microsoft is not in person 2's set either",
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "2" },
                { name: "len(s) ≤ len(t)", value: "2 ≤ 2 → True" },
                { name: "s ≤ t", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Keep person 1",
          body: "No superset found → append: `res = [0, 1]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "muted" },
                { key: "person 1", value: "{google, microsoft}", state: "found" },
                { key: "person 2", value: "{google, facebook}", state: "muted" },
                { key: "person 3", value: "{google}", state: "muted" },
                { key: "person 4", value: "{amazon}", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "res", value: "[0, 1]", state: "new" }] },
          ],
        },
        {
          title: "i = 2: inside person 0",
          body:
            "`s = {google, facebook}`. Against person 0: `2 <= 3` passes and both companies are present → `s <= t` is `True`. Break - person 2 is dropped.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "found" },
                { key: "person 1", value: "{google, microsoft}", state: "muted" },
                { key: "person 2", value: "{google, facebook}", state: "active" },
                { key: "person 3", value: "{google}", state: "muted" },
                { key: "person 4", value: "{amazon}", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "s = person 2's set",
              values: ["google", "facebook"],
              states: { 0: "found", 1: "found" },
              caption: "both are in person 0's set",
            },
            { kind: "vars", items: [{ name: "s ≤ t", value: "True", state: "found" }] },
          ],
        },
        {
          title: "i = 3: google is enough",
          body:
            "`s = {google}`, size 1. Person 0's set contains it → subset → dropped. Persons 1, 2 and 4 are long enough too, but person 0 already ended the search.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "found" },
                { key: "person 1", value: "{google, microsoft}", state: "muted" },
                { key: "person 2", value: "{google, facebook}", state: "muted" },
                { key: "person 3", value: "{google}", state: "active" },
                { key: "person 4", value: "{amazon}", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "s = person 3's set",
              values: ["google"],
              states: { 0: "found" },
              caption: "google is in person 0's set",
            },
            { kind: "vars", items: [{ name: "s ≤ t", value: "True", state: "found" }] },
          ],
        },
        {
          title: "i = 4: amazon fits nowhere",
          body:
            "`{amazon}` is not a subset of any other set - every `s <= t` fails → append 4: `res = [0, 1, 4]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "muted" },
                { key: "person 1", value: "{google, microsoft}", state: "muted" },
                { key: "person 2", value: "{google, facebook}", state: "muted" },
                { key: "person 3", value: "{google}", state: "muted" },
                { key: "person 4", value: "{amazon}", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 4]",
              sub: "O(n² · k) time with set lookups",
            },
          ],
        },
      ],
    },
    {
      id: "sort-keep-maximal",
      name: "Sort by size, keep maximal sets",
      tagline: "Big lists first: a set only needs to be tested against the maximal sets kept so far.",
      time: "O(n² · k) worst case, far less in practice",
      space: "O(n · k)",
      pseudocode: [
        "sets = [set(c) for c in fav]",
        "order = sorted(range(n), key=lambda i: -len(sets[i]))",
        "maximal = []",
        "res = []",
        "for i in order:",
        "    if not any(sets[i] <= sets[j] for j in maximal):",
        "        maximal.append(i); res.append(i)",
        "return sorted(res)",
      ],
      code: `def people_indexes(favorite_companies):
    sets = [set(c) for c in favorite_companies]
    order = sorted(range(len(sets)), key=lambda i: len(sets[i]), reverse=True)
    maximal = []
    res = []
    for i in order:
        if not any(sets[i] <= sets[j] for j in maximal):
            maximal.append(i)
            res.append(i)
    return sorted(res)`,
      steps: [
        {
          title: "Biggest sets first",
          body:
            "Sort person indices by set size, largest first: here `order = [0, 1, 2, 3, 4]` because the sizes `3, 2, 2, 1, 1` are already descending.\n\n`maximal` holds the sets kept so far. All lists are guaranteed distinct, so equal sets never appear and a set can only be a subset of one of these.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [0, 1, 2, 3, 4],
              indexLabels: [3, 2, 2, 1, 1],
              states: { 0: "active" },
              caption: "cell = person, small label = set size (descending)",
            },
            {
              kind: "hash",
              label: "maximal",
              entries: [],
              emptyHint: "nothing kept yet",
            },
          ],
        },
        {
          title: "i = 0: keep the first set",
          body:
            "With `maximal` empty, `any(...)` is `False`, so `not any(...)` is `True`. Person 0 is kept in both lists.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "maximal",
              entries: [{ key: "person 0", value: "{leetcode, google, facebook}", state: "new" }],
            },
            { kind: "vars", items: [{ name: "res", value: "[0]", state: "new" }] },
          ],
        },
        {
          title: "i = 1: not inside person 0",
          body:
            "Test `{google, microsoft} <= {leetcode, google, facebook}`: `microsoft` is missing → `False`. Person 1 is maximal as well - keep it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "maximal",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "active" },
                { key: "person 1", value: "{google, microsoft}", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "person 1's set",
              values: ["google", "microsoft"],
              states: { 0: "found", 1: "out" },
              caption: "microsoft is missing from person 0's set",
            },
            { kind: "vars", items: [{ name: "res", value: "[0, 1]", state: "new" }] },
          ],
        },
        {
          title: "i = 2: one test, inside 0",
          body:
            "`{google, facebook} <= {leetcode, google, facebook}` is `True`, because person 0 is maximal. So `any(...)` is `True` and person 2 is skipped after a single comparison.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why only maximal sets matter",
            text: "If a set was already dropped because it sits inside another one, anything inside it sits inside that one too - subset is transitive. Testing against the maximal sets is enough.",
          },
          visual: [
            {
              kind: "hash",
              label: "maximal",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "found" },
                { key: "person 1", value: "{google, microsoft}", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "person 2's set",
              values: ["google", "facebook"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "tests", value: "1 → skip" }] },
          ],
        },
        {
          title: "i = 3: inside 0 as well",
          body: "`{google}` is a subset of person 0's set → skipped, no new maximal entry.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "maximal",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "found" },
                { key: "person 1", value: "{google, microsoft}", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "person 3's set",
              values: ["google"],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "tests", value: "1 → skip" }] },
          ],
        },
        {
          title: "i = 4: keep amazon",
          body:
            "`{amazon}` fails against person 0 and against person 1, so it becomes maximal too: `maximal = [0, 1, 4]` and `res = [0, 1, 4]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "maximal",
              entries: [
                { key: "person 0", value: "{leetcode, google, facebook}", state: "active" },
                { key: "person 1", value: "{google, microsoft}", state: "active" },
                { key: "person 4", value: "{amazon}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "res", value: "[0, 1, 4]", state: "new" }] },
          ],
        },
        {
          title: "Sort the indices",
          body:
            "`res` was filled in size order, not index order, so the final `sorted(res)` restores increasing indices.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted(res)",
              values: [0, 1, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 4]",
              sub: "each set tested only against maximal sets",
            },
          ],
        },
      ],
    },
  ],
};
