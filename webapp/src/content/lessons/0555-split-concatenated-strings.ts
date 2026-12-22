import type { Lesson } from "../../lib/types";

export const splitConcatenatedStrings: Lesson = {
  question: 555,
  statement:
    "You are given an array of strings `strs`. Join them into one big loop - the end of the last string touches the start of the first - and you may reverse any subset of the strings before joining. Then cut the loop at any point and read it clockwise. Return the lexicographically largest string you can obtain.",
  example: {
    input: 'strs = ["abc","xyz"]',
    output: '"zyxcba"',
    explanation: 'Reverse both strings: "cba" + "zyx" = loop "cbazyx". Cutting before the "zyx" reads "zyx" + "cba" = "zyxcba".',
  },
  tags: ["String", "Greedy"],
  approaches: [
    /* ------------------------------------------------------------------ */
    /* 1. Brute force: every reversal mask × every cut                     */
    /* ------------------------------------------------------------------ */
    {
      id: "every-reversal-every-cut",
      name: "Every reversal, every cut",
      tagline: "Enumerate all 2ⁿ orientation choices, and for each loop try all of its cuts.",
      time: "O(2ⁿ · L²)",
      space: "O(L)",
      pseudocode: [
        'n, best = len(strs), ""',
        "for mask in 0 .. 2^n - 1:",
        "    parts = []",
        "    for i in 0 .. n-1:",
        "        parts.append(strs[i][::-1] if bit i of mask else strs[i])",
        '    loop = "".join(parts)',
        "    for cut in 0 .. len(loop)-1:",
        "        best = max(best, loop[cut:] + loop[:cut])",
        "return best",
      ],
      code: `def split_looped_string(strs):
    n, best = len(strs), ""
    for mask in range(1 << n):
        parts = []
        for i in range(n):
            s = strs[i]
            parts.append(s[::-1] if mask >> i & 1 else s)
        loop = "".join(parts)
        for cut in range(len(loop)):
            best = max(best, loop[cut:] + loop[:cut])
    return best`,
      steps: [
        {
          title: "Four loops, six cuts each",
          body:
            '`strs` has 2 strings and each one can be kept or reversed independently: `2² = 4` loops. Each loop is 6 characters long, so it has 6 cut points - 24 candidates in total.\n\n`best` starts empty and keeps the lexicographically largest candidate seen so far.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "raw concatenation",
              chars: true,
              values: ["a", "b", "c", "x", "y", "z"],
              caption: "the strings as given · each may flip before joining",
            },
            {
              kind: "vars",
              items: [
                { name: "masks", value: "4" },
                { name: "cuts per loop", value: "6" },
                { name: "best", value: '""' },
              ],
            },
          ],
        },
        {
          title: "mask 0: loop = abcxyz",
          body:
            'No string flipped. Cutting `abcxyz` at every position gives `abcxyz, bcxyza, cxyzab, xyzabc, yzabcx, zabcxy`. The largest starts with the biggest first character, `z`: **zabcxy**.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "loop",
              chars: true,
              values: ["a", "b", "c", "x", "y", "z"],
            },
            {
              kind: "array",
              label: "best rotation",
              chars: true,
              values: ["z", "a", "b", "c", "x", "y"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: "zabcxy · starts with z",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0" },
                { name: "best", value: "zabcxy", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 1: loop = cbaxyz",
          body:
            'Reverse the first string: `cba` + `xyz` = `cbaxyz`. Its rotations are `cbaxyz, baxyzc, axyzcb, xyzcba, yzcbax, zcbaxy`, so the best is **zcbaxy**.\n\nCompare with the current best `zabcxy`: the first characters tie (`z`), then `c > a` - the new one wins.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "loop",
              chars: true,
              values: ["c", "b", "a", "x", "y", "z"],
            },
            {
              kind: "array",
              label: "best rotation",
              chars: true,
              values: ["z", "c", "b", "a", "x", "y"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" },
              caption: "zcbaxy · beats zabcxy at index 1 (c > a)",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "1" },
                { name: "best", value: "zcbaxy", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 2: loop = abczyx",
          body:
            'Now reverse only the second string: `abc` + `zyx` = `abczyx`. Its best rotation is **zyxabc**.\n\nAgainst `zcbaxy`: `z` ties, then `y > c` - a new best.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "loop",
              chars: true,
              values: ["a", "b", "c", "z", "y", "x"],
            },
            {
              kind: "array",
              label: "best rotation",
              chars: true,
              values: ["z", "y", "x", "a", "b", "c"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" },
              caption: "zyxabc · beats zcbaxy at index 1 (y > c)",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "2" },
                { name: "best", value: "zyxabc", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 3: loop = cbazyx",
          body:
            'Both reversed: `cba` + `zyx` = `cbazyx`. Cutting after the third character reads `zyx` then `cba` → **zyxcba**.\n\nAgainst `zyxabc`: `zyx` ties and `c > a`. Final best.',
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "loop",
              chars: true,
              values: ["c", "b", "a", "z", "y", "x"],
            },
            {
              kind: "array",
              label: "best rotation",
              chars: true,
              values: ["z", "y", "x", "c", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: "zyxcba · beats zyxabc at index 3 (c > a)",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "3" },
                { name: "best", value: "zyxcba", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return zyxcba",
          body:
            'All 24 candidates were considered and the largest is `zyxcba`.\n\nExhaustive search is correct but costs `2ⁿ` loops, each with up to `L` cuts - exponential in the number of strings.',
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: '"zyxcba"', sub: "exponential · too slow for many strings" }],
        },
      ],
    },
    /* ------------------------------------------------------------------ */
    /* 2. Per-split rotation                                               */
    /* ------------------------------------------------------------------ */
    {
      id: "per-split-rotation",
      name: "Per-split rotation",
      tagline: "Orient every string greedily, then only the string that gets cut needs both orientations and every split position.",
      time: "O(L²)",
      space: "O(L)",
      pseudocode: [
        'loop = ""',
        "for s in strs:",
        "    loop += max(s, s[::-1])",
        'best, st = "", 0',
        "for i, s in enumerate(strs):",
        "    body = loop[st + len(s):] + loop[:st]",
        "    for p in (s, s[::-1]):",
        "        for j in range(len(p)):",
        "            best = max(best, p[j:] + body + p[:j])",
        "    st += len(s)",
        "return best",
      ],
      code: `def split_looped_string(strs):
    loop = ""
    for s in strs:
        loop += max(s, s[::-1])
    best, st = "", 0
    for i, s in enumerate(strs):
        body = loop[st + len(s):] + loop[:st]
        for p in (s, s[::-1]):
            for j in range(len(p)):
                best = max(best, p[j:] + body + p[:j])
        st += len(s)
    return best`,
      steps: [
        {
          title: "Orient every string the greedy way",
          body:
            "For the strings that are **not** cut, orientation only matters locally: each should be in its larger direction, `max(s, s[::-1])`. Here `abc` → `cba` and `xyz` → `zyx`, so the base loop is **cbazyx**.\n\nThe string that contains the cut is the exception - it gets special treatment next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "loop",
              chars: true,
              values: ["c", "b", "a", "z", "y", "x"],
              caption: 'max("abc","cba") + max("xyz","zyx")',
            },
            { kind: "vars", items: [{ name: "loop", value: "cbazyx" }] },
          ],
        },
        {
          title: "The cut lands inside one string",
          body:
            "Suppose the cut is inside string `i`, at position `j` of its orientation `p`. The tail `p[j:]` starts the answer, then the rest of the loop in order (`body`), then the head `p[:j]` closes it:\n\n`candidate = p[j:] + body + p[:j]`\n\nFor `i = 0` (the string `abc`), `body = loop[3:] + loop[:0] = zyx`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "loop",
              chars: true,
              values: ["c", "b", "a", "z", "y", "x"],
              window: { from: 0, to: 2 },
              caption: "string 0 occupies cba · everything else is body",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "body", value: "zyx", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 0, p = abc · best czyxab",
          body:
            "Try every split of `p = abc`:\n\n- `j = 0`: `abc` + `zyx` = `abczyx`\n- `j = 1`: `bc` + `zyx` + `a` = `bczyxa`\n- `j = 2`: `c` + `zyx` + `ab` = `czyxab`\n\nThe largest is **czyxab** - it starts with `c` and puts `z` right after.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidate at j = 2",
              chars: true,
              values: ["c", "z", "y", "x", "a", "b"],
              states: { 0: "found", 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare" },
              caption: "tail p[j:] · body · head p[:j]",
            },
            { kind: "vars", items: [{ name: "best", value: "czyxab", state: "found" }] },
          ],
        },
        {
          title: "i = 0, p = cba · no improvement",
          body:
            "Flip the cut string: `p = cba`:\n\n- `j = 0`: `cbazyx`\n- `j = 1`: `bazyxc`\n- `j = 2`: `azyxcb`\n\n`cbazyx` is the only contender, and it loses to `czyxab` at the second character (`b < z`). `best` stays.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidate at j = 0",
              chars: true,
              values: ["c", "b", "a", "z", "y", "x"],
              states: { 0: "found", 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare" },
              caption: "cbazyx · loses to czyxab (b < z)",
            },
            { kind: "vars", items: [{ name: "best", value: "czyxab" }] },
          ],
        },
        {
          title: "i = 1, p = xyz · best zcbaxy",
          body:
            "Move to `i = 1` (`xyz`), so `body = loop[:3] = cba`:\n\n- `j = 0`: `xyzcba`\n- `j = 1`: `yzcbax`\n- `j = 2`: `zcbaxy`\n\n**zcbaxy** beats `czyxab` because `z > c` at the first character.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "loop",
              chars: true,
              values: ["c", "b", "a", "z", "y", "x"],
              window: { from: 3, to: 5 },
              caption: "string 1 occupies zyx · the rest is body = cba",
            },
            {
              kind: "array",
              label: "candidate at j = 2",
              chars: true,
              values: ["z", "c", "b", "a", "x", "y"],
              states: { 0: "found", 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare" },
              caption: "zcbaxy · new best",
            },
            { kind: "vars", items: [{ name: "best", value: "zcbaxy", state: "found" }] },
          ],
        },
        {
          title: "i = 1, p = zyx · zyxcba wins",
          body:
            "Flip it: `p = zyx`:\n\n- `j = 0`: `zyx` + `cba` = `zyxcba`\n- `j = 1`: `yx` + `cba` + `z` = `yxcbaz`\n- `j = 2`: `x` + `cba` + `zy` = `xcbazy`\n\n`zyxcba` vs `zcbaxy`: `z` ties, then `y > c`. New best.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidate at j = 0",
              chars: true,
              values: ["z", "y", "x", "c", "b", "a"],
              states: { 0: "found", 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare" },
              caption: "zyxcba · beats zcbaxy at index 1 (y > c)",
            },
            { kind: "vars", items: [{ name: "best", value: "zyxcba", state: "found" }] },
          ],
        },
        {
          title: "Return zyxcba",
          body:
            "Both strings were tried in both orientations with every split position. The best candidate is `zyxcba`.\n\nOnly `2L` candidates are examined instead of `2ⁿ · L` - polynomial in the total length.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: '"zyxcba"', sub: "O(L²) time · O(L) space" }],
        },
      ],
    },
  ],
};
